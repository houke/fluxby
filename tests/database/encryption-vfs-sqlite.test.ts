import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { beforeAll, describe, expect, it } from 'vitest';
import * as SQLite from '@journeyapps/wa-sqlite';
import { EncryptionVFS } from '../../packages/database/src/encryption-vfs';

type Module = Record<string, unknown>;
type StoredFile = { size: number; data: ArrayBuffer };
type BaseVfs = {
  mapNameToFile: Map<string, StoredFile>;
  mapIdToFile: Map<number, unknown>;
};

const require = createRequire(import.meta.url);
let createModule: () => Promise<Module>;
let createBase: (module: Module) => Promise<BaseVfs>;

beforeAll(async () => {
  const wasmBinary = await readFile(
    require.resolve('@journeyapps/wa-sqlite/dist/wa-sqlite-async.wasm')
  );
  const { default: factory } =
    await import('@journeyapps/wa-sqlite/dist/wa-sqlite-async.mjs');
  createModule = () =>
    (factory as (options: object) => Promise<Module>)({ wasmBinary });
  // Like IndexedDB storage in the desktop app, this VFS writes, truncates and
  // reads file sizes synchronously.
  const { MemoryVFS } = await import(
    // @ts-expect-error - wa-sqlite VFS modules have no type declarations
    '@journeyapps/wa-sqlite/src/examples/MemoryVFS.js'
  );
  createBase = (module) => MemoryVFS.create('memory', module);
});

async function open(files?: Map<string, StoredFile>, key = new Uint8Array(32)) {
  const module = await createModule();
  const sqlite3 = SQLite.Factory(module);
  const base = await createBase(module);
  if (files) base.mapNameToFile = files;
  const vfs = new EncryptionVFS('encrypted', module, base, key);
  await vfs.initialize();
  sqlite3.vfs_register(
    vfs as unknown as Parameters<typeof sqlite3.vfs_register>[0],
    true
  );
  const db = await sqlite3.open_v2('test.db');
  const all = async (sql: string) => {
    const rows: unknown[][] = [];
    await sqlite3.exec(db, sql, (row) => void rows.push(row));
    return rows;
  };
  return { all, base, vfs, close: () => sqlite3.close(db) };
}

function storedBytes(files: Map<string, StoredFile>): Buffer {
  return Buffer.concat(
    [...files.values()].map((file) => Buffer.from(file.data, 0, file.size))
  );
}

describe('SQLite on encrypted storage with synchronous writes', () => {
  it('stores, reopens and verifies data without writing readable text', async () => {
    const first = await open();
    await first.all(`
      CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT);
      WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 5000)
      INSERT INTO t SELECT i, 'readable-marker-' || i FROM n;
      CREATE INDEX t_name ON t (name);
      DELETE FROM t WHERE id % 3 = 0;
      VACUUM;
    `);
    const files = first.base.mapNameToFile;
    await first.close();

    const stored = storedBytes(files);
    expect(stored.length).toBeGreaterThan(100_000);
    expect(stored.length % 4124).toBe(0);
    expect(stored.includes('readable-marker')).toBe(false);
    expect(stored.includes('SQLite format 3')).toBe(false);

    const second = await open(files);
    expect(await second.all('PRAGMA integrity_check')).toEqual([['ok']]);
    expect(await second.all('SELECT COUNT(*) FROM t')).toEqual([[3334]]);
    await second.close();
  });

  it('undoes a transaction larger than the page cache', async () => {
    const db = await open();
    await db.all(`
      PRAGMA cache_size = 5;
      CREATE TABLE t (id INTEGER PRIMARY KEY, value BLOB);
      INSERT INTO t VALUES (1, randomblob(100));
      BEGIN;
      WITH RECURSIVE n(i) AS (SELECT 2 UNION ALL SELECT i + 1 FROM n WHERE i < 500)
      INSERT INTO t SELECT i, randomblob(3000) FROM n;
      ROLLBACK;
    `);
    expect(await db.all('SELECT COUNT(*) FROM t')).toEqual([[1]]);
    expect(await db.all('PRAGMA integrity_check')).toEqual([['ok']]);
    await db.close();
  });

  it('refuses a wrong key instead of returning unreadable data', async () => {
    const first = await open();
    await first.all('CREATE TABLE t (id INTEGER); INSERT INTO t VALUES (1);');
    const files = first.base.mapNameToFile;
    await first.close();

    await expect(open(files, new Uint8Array(32).fill(1))).rejects.toThrow();

    // The refusal leaves the data intact for the right key.
    const third = await open(files);
    expect(await third.all('SELECT * FROM t')).toEqual([[1]]);
    await third.close();
  });
});
