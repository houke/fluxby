/**
 * Encrypted SQLite storage in IndexedDB (desktop app and local development).
 *
 * The encrypted database has its own IndexedDB database, so existing
 * unencrypted data is never changed in place. A marker in the encrypted
 * database decides which copy counts:
 *
 * - no marker: the unencrypted database (if any) is the real one. Anything in
 *   the encrypted database is an unfinished copy and is overwritten.
 * - marker: the encrypted database is the real one. Unencrypted leftovers are
 *   removed and never read again.
 *
 * The marker is written only after the copy was read back, decrypted and
 * compared, so stopping the app at any moment cannot lose data.
 *
 * Note: This file uses `any` types for wa-sqlite library interop where
 * TypeScript definitions are incomplete or unavailable.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

import * as VFS from '@journeyapps/wa-sqlite/src/sqlite-constants.js';
import { EncryptionVFS } from './encryption-vfs.js';
import { dbLog } from './logger.js';

export const ENCRYPTED_IDB_NAME = 'fluxby-encrypted';
const MARKER = 'fluxby-encryption-complete';
const MIGRATION_LOCK = 'fluxby-encrypt-database';
const PAGE_SIZE = 4096;
const PAGES_PER_READ = 64;
// Write in bounded batches: the VFS keeps queued pages in memory until a sync.
const PAGES_PER_SYNC = 1024;

type SqliteApi = {
  open_v2: (filename: string, flags?: number, vfs?: string) => Promise<number>;
  close: (db: number) => Promise<number>;
  exec: (db: number, sql: string) => Promise<number>;
  vfs_register: (vfs: unknown, makeDefault?: boolean) => number;
};

export interface IndexedDbVfsOptions {
  module: unknown;
  sqlite3: SqliteApi;
  /** SQLite file name inside the VFS */
  dbPath: string;
  /** IndexedDB database that holds the unencrypted SQLite file */
  plainIdbName: string;
  /** Returns a VFS name that was not used before with this WASM module */
  uniqueName: () => string;
  encryptionKey?: Uint8Array;
}

let encrypting = false;

/** Encrypting a large database once can take longer than a normal start. */
export function isEncryptingDatabase(): boolean {
  return encrypting;
}

/** Open an existing IndexedDB database; never create a missing one. */
function openExisting(name: string): Promise<IDBDatabase | null> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name);
    let missing = false;
    request.onupgradeneeded = (event) => {
      if (event.oldVersion !== 0) return;
      missing = true;
      request.transaction?.abort();
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      if (missing) resolve(null);
      else reject(request.error ?? new Error(`Could not open ${name}`));
    };
  });
}

function finished(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('IndexedDB transaction aborted'));
  });
}

async function hasMarker(): Promise<boolean> {
  const db = await openExisting(ENCRYPTED_IDB_NAME);
  if (!db) return false;
  try {
    if (!db.objectStoreNames.contains('metadata')) return false;
    const transaction = db.transaction('metadata', 'readonly');
    const request = transaction.objectStore('metadata').get(MARKER);
    await finished(transaction);
    return request.result !== undefined;
  } finally {
    db.close();
  }
}

async function writeMarker(): Promise<void> {
  const db = await openExisting(ENCRYPTED_IDB_NAME);
  if (!db) throw new Error('Encrypted database storage is missing');
  try {
    const transaction = db.transaction('metadata', 'readwrite', {
      durability: 'strict',
    });
    // The VFS keeps one metadata record per file; this name is never a file.
    transaction
      .objectStore('metadata')
      .put({ name: MARKER, fileSize: 0, version: 0 });
    await finished(transaction);
  } finally {
    db.close();
  }
}

/** Remove the unencrypted copy. Emptying it also works while it is open. */
async function removePlainDatabase(name: string): Promise<void> {
  const db = await openExisting(name);
  if (!db) return;
  try {
    const stores = Array.from(db.objectStoreNames);
    if (stores.length > 0) {
      const transaction = db.transaction(stores, 'readwrite', {
        durability: 'strict',
      });
      for (const store of stores) transaction.objectStore(store).clear();
      await finished(transaction);
    }
  } finally {
    db.close();
  }
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(name);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    // Another open connection only postpones this; the content is gone.
    request.onblocked = () => resolve();
  });
}

async function createIdbVfs(
  idbName: string,
  name: string,
  module: unknown
): Promise<any> {
  const vfsModule: any =
    await import('@journeyapps/wa-sqlite/src/examples/IDBBatchAtomicVFS.js');
  const vfs = await vfsModule.IDBBatchAtomicVFS.create(name, module, {
    idbName,
  });
  // The lock name is based on this. The default uses the VFS name, which
  // differs after a reopen, so two windows could write at the same time.
  vfs.getFilename = (fileId: number) =>
    `IDB(${idbName}):${vfs.mapIdToFile.get(fileId).path}`;
  return vfs;
}

function check(result: number, action: string): void {
  if (result !== VFS.SQLITE_OK) {
    throw new Error(`Database encryption: ${action} failed (code ${result})`);
  }
}

// File ids of SQLite are memory addresses, so negative ids never collide.
let nextFileId = -1;

/** Use a file directly through its VFS, holding the lock SQLite would hold. */
async function withFile<T>(
  vfs: any,
  dbPath: string,
  create: boolean,
  use: (fileId: number, size: number) => Promise<T>
): Promise<T | null> {
  const fileId = nextFileId--;
  const flags =
    VFS.SQLITE_OPEN_MAIN_DB |
    VFS.SQLITE_OPEN_READWRITE |
    (create ? VFS.SQLITE_OPEN_CREATE : 0);
  const opened = await vfs.jOpen(
    dbPath,
    fileId,
    flags,
    new DataView(new ArrayBuffer(4))
  );
  if (opened === VFS.SQLITE_CANTOPEN && !create) return null;
  check(opened, 'opening the file');
  try {
    check(await vfs.jLock(fileId, VFS.SQLITE_LOCK_SHARED), 'locking the file');
    try {
      const size = new DataView(new ArrayBuffer(8));
      check(await vfs.jFileSize(fileId, size), 'reading the file size');
      return await use(fileId, Number(size.getBigInt64(0, true)));
    } finally {
      await vfs.jUnlock(fileId, VFS.SQLITE_LOCK_NONE);
    }
  } finally {
    await vfs.jClose(fileId);
  }
}

async function readFile(
  vfs: any,
  dbPath: string
): Promise<Uint8Array<ArrayBuffer> | null> {
  return withFile(vfs, dbPath, false, async (fileId, size) => {
    const data = new Uint8Array(size);
    for (let start = 0; start < size; start += PAGES_PER_READ * PAGE_SIZE) {
      const end = Math.min(start + PAGES_PER_READ * PAGE_SIZE, size);
      const reads: Promise<number>[] = [];
      for (let offset = start; offset < end; offset += PAGE_SIZE) {
        const page = data.subarray(offset, Math.min(offset + PAGE_SIZE, end));
        reads.push(vfs.jRead(fileId, page, offset));
      }
      for (const result of await Promise.all(reads)) {
        check(result, 'reading a page');
      }
    }
    return data;
  });
}

async function writeFile(
  vfs: any,
  dbPath: string,
  data: Uint8Array
): Promise<void> {
  await withFile(vfs, dbPath, true, async (fileId) => {
    check(await vfs.jTruncate(fileId, 0), 'clearing an unfinished copy');
    let pages = 0;
    for (let offset = 0; offset < data.length; offset += PAGE_SIZE) {
      check(
        await vfs.jWrite(
          fileId,
          data.subarray(offset, offset + PAGE_SIZE),
          offset
        ),
        'writing a page'
      );
      if (++pages % PAGES_PER_SYNC === 0) {
        check(
          await vfs.jSync(fileId, VFS.SQLITE_SYNC_NORMAL),
          'saving the copy'
        );
      }
    }
    // The same commit sequence SQLite uses: publish the pages, then flush.
    vfs.jFileControl(
      fileId,
      VFS.SQLITE_FCNTL_SYNC,
      new DataView(new ArrayBuffer(8))
    );
    check(await vfs.jSync(fileId, VFS.SQLITE_SYNC_NORMAL), 'saving the copy');
  });
}

function sameBytes(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index++) {
    if (left[index] !== right[index]) return false;
  }
  return true;
}

/** Copy the unencrypted database, if there is one, and verify the copy. */
async function encryptExistingDatabase(
  options: IndexedDbVfsOptions,
  encryptedVfs: any
): Promise<void> {
  const { module, sqlite3, dbPath, plainIdbName, uniqueName } = options;
  const existing = await openExisting(plainIdbName);
  if (!existing) return;
  existing.close();

  const plainVfs = await createIdbVfs(plainIdbName, uniqueName(), module);
  try {
    const size = await withFile(
      plainVfs,
      dbPath,
      false,
      async (_fileId, fileSize) => fileSize
    );
    if (!size) return;

    dbLog('Encrypting the existing database...');
    // Let SQLite finish or undo a transaction that a crash interrupted, so
    // the database file on its own is complete before it is copied.
    sqlite3.vfs_register(plainVfs, false);
    const handle = await sqlite3.open_v2(dbPath, undefined, plainVfs.name);
    try {
      await sqlite3.exec(handle, 'SELECT COUNT(*) FROM sqlite_master');
    } finally {
      await sqlite3.close(handle);
    }

    const plain = await readFile(plainVfs, dbPath);
    if (!plain?.length) throw new Error('Database encryption: no source data');
    await writeFile(encryptedVfs, dbPath, plain);
    const copy = await readFile(encryptedVfs, dbPath);
    if (!copy || !sameBytes(plain, copy)) {
      throw new Error('Database encryption: the encrypted copy is different');
    }
    dbLog('Existing database encrypted and verified');
  } finally {
    plainVfs.close();
  }
}

/**
 * Create the IndexedDB VFS for this session, encrypting existing data first
 * when a key is available. The caller registers and later closes the VFS.
 */
export async function createIndexedDbVfs(
  options: IndexedDbVfsOptions
): Promise<{ vfs: any; close: () => void }> {
  const { module, plainIdbName, uniqueName, encryptionKey } = options;

  if (!encryptionKey) {
    // Opening an empty unencrypted database here would look like data loss.
    if (await hasMarker()) {
      throw new Error('This database is encrypted and needs the password');
    }
    const vfs = await createIdbVfs(plainIdbName, uniqueName(), module);
    return { vfs, close: () => vfs.close() };
  }

  const baseVfs = await createIdbVfs(ENCRYPTED_IDB_NAME, uniqueName(), module);
  try {
    const vfs = new EncryptionVFS(uniqueName(), module, baseVfs, encryptionKey);
    await vfs.initialize();
    // One window encrypts; another one waits and then finds the marker.
    await navigator.locks.request(MIGRATION_LOCK, async () => {
      if (await hasMarker()) return;
      encrypting = true;
      try {
        await encryptExistingDatabase(options, vfs);
        await writeMarker();
      } finally {
        encrypting = false;
      }
    });
    try {
      await removePlainDatabase(plainIdbName);
    } catch (error) {
      // The encrypted copy is already in use; the next start tries again.
      console.error('Could not remove the unencrypted database:', error);
    }
    return { vfs, close: () => baseVfs.close() };
  } catch (error) {
    baseVfs.close();
    throw error;
  }
}
