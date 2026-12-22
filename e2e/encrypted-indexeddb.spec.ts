import { expect, type Page } from '@playwright/test';
import { resolve } from 'node:path';
import { test } from './browser-test';

/**
 * The desktop app keeps its database in IndexedDB. Localhost uses the same
 * storage, so these tests run the real SQLite, encryption and IndexedDB code.
 */
const DATABASE_MODULE = `/app/@fs${resolve('packages/database/src/index.ts')}`;
const BLANK_PAGE = '/app/__encrypted_storage_test__';
const PLAIN = 'idb-fluxby-base-0';
const ENCRYPTED = 'fluxby-encrypted';

// The shared package contains React components, which the dev server only loads
// after its refresh preamble.
const BLANK_HTML = `<!doctype html><script>
  window.$RefreshReg$ = () => {};
  window.$RefreshSig$ = () => (type) => type;
  window.__vite_plugin_react_preamble_installed__ = true;
</script>`;

async function openBlankPage(page: Page) {
  // The app itself must not open the database during these tests.
  await page.route(`**${BLANK_PAGE}`, (route) =>
    route.fulfill({ contentType: 'text/html', body: BLANK_HTML })
  );
  await page.goto(BLANK_PAGE);
}

/** Open the database with or without a key, run SQL, and close it again. */
async function run(
  page: Page,
  options: { key?: number; sql: string[]; close?: boolean }
): Promise<Record<string, unknown>[][]> {
  return page.evaluate(
    async ({ module, key, sql, close }) => {
      const { createDatabase, closeAndResetForReinit } = await import(module);
      const db = await createDatabase({
        dbPath: 'fluxby.db',
        autoMigrate: false,
        encryptionKey:
          key === undefined ? undefined : new Uint8Array(32).fill(key),
      });
      const results = [];
      for (const statement of sql) results.push(await db.queryAsync(statement));
      if (close !== false) await closeAndResetForReinit();
      return results;
    },
    { module: DATABASE_MODULE, ...options }
  );
}

/** Everything IndexedDB holds for a database, as searchable text. */
async function storedText(page: Page, name: string): Promise<string | null> {
  return page.evaluate(async (databaseName) => {
    const databases = await indexedDB.databases();
    if (!databases.some((database) => database.name === databaseName))
      return null;
    const db = await new Promise<IDBDatabase>((done, fail) => {
      const request = indexedDB.open(databaseName);
      request.onsuccess = () => done(request.result);
      request.onerror = () => fail(request.error);
    });
    const blocks = await new Promise<{ data: Uint8Array }[]>((done, fail) => {
      const request = db.transaction('blocks').objectStore('blocks').getAll();
      request.onsuccess = () => done(request.result);
      request.onerror = () => fail(request.error);
    });
    db.close();
    const decoder = new TextDecoder('latin1');
    return blocks.map((block) => decoder.decode(block.data)).join('');
  }, name);
}

const CREATE = [
  'CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT)',
  `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 20000)
   INSERT INTO t SELECT i, 'readable-marker-' || i FROM n`,
];
const INSPECT = [
  'PRAGMA integrity_check',
  'SELECT COUNT(*) AS count, SUM(LENGTH(name)) AS size FROM t',
];
const COMPLETE = [
  [{ integrity_check: 'ok' }],
  [{ count: 20000, size: 408894 }],
];

test.beforeEach(({ baseURL }) => {
  test.setTimeout(120_000);
  test.skip(
    new URL(baseURL ?? '').hostname !== 'localhost',
    'IndexedDB storage is used by the desktop app and on localhost'
  );
});

test('existing desktop data is encrypted, verified and removed as plain text', async ({
  page,
}) => {
  await openBlankPage(page);
  await run(page, { sql: CREATE });
  expect(await storedText(page, PLAIN)).toContain('readable-marker');

  await page.reload();
  expect(await run(page, { key: 7, sql: INSPECT })).toEqual(COMPLETE);
  const encrypted = await storedText(page, ENCRYPTED);
  expect(encrypted?.length).toBeGreaterThan(400_000);
  expect(encrypted).not.toContain('readable-marker');
  expect(encrypted).not.toContain('SQLite format 3');
  expect(await storedText(page, PLAIN)).toBeNull();

  // Changes survive reopening, within one session and after a restart.
  await run(page, { key: 7, sql: ["INSERT INTO t VALUES (20001, 'new')"] });
  for (let restart = 0; restart < 3; restart++) {
    await page.reload();
    expect(
      await run(page, { key: 7, sql: ['SELECT COUNT(*) AS count FROM t'] })
    ).toEqual([[{ count: 20001 }]]);
  }
});

test('a wrong or missing key is refused and leaves the data intact', async ({
  page,
}) => {
  await openBlankPage(page);
  await run(page, { key: 7, sql: CREATE });
  await page.reload();
  await expect(run(page, { key: 8, sql: INSPECT })).rejects.toThrow();
  await page.reload();
  await expect(run(page, { sql: INSPECT })).rejects.toThrow(
    /needs the password/
  );
  await page.reload();
  expect(await run(page, { key: 7, sql: INSPECT })).toEqual(COMPLETE);
});

test('stopping the app at any moment while encrypting loses nothing', async ({
  page,
}) => {
  await openBlankPage(page);
  await run(page, { sql: CREATE });

  // Reloading kills the page without cleanup, at a later point every time.
  for (const delay of [0, 5, 20, 50, 100, 200, 400]) {
    await page.reload();
    await page.evaluate(
      ({ module, wait }) =>
        import(module).then(({ createDatabase }) => {
          void createDatabase({
            dbPath: 'fluxby.db',
            autoMigrate: false,
            encryptionKey: new Uint8Array(32).fill(7),
          }).catch(() => undefined);
          return new Promise((done) => setTimeout(done, wait));
        }),
      { module: DATABASE_MODULE, wait: delay }
    );
  }
  await page.reload();
  expect(await run(page, { key: 7, sql: INSPECT })).toEqual(COMPLETE);
  expect(await storedText(page, PLAIN)).toBeNull();
});

test('stopping the app while saving keeps every finished transaction', async ({
  page,
}) => {
  await openBlankPage(page);
  await run(page, {
    key: 7,
    sql: ['CREATE TABLE t (batch INTEGER, value BLOB)'],
  });

  let confirmed = 0;
  for (const delay of [30, 80, 150, 250, 400]) {
    await page.reload();
    confirmed = await page.evaluate(
      async ({ module, wait, start }) => {
        const { createDatabase } = await import(module);
        const db = await createDatabase({
          dbPath: 'fluxby.db',
          autoMigrate: false,
          encryptionKey: new Uint8Array(32).fill(7),
        });
        let done = start;
        void (async () => {
          for (;;) {
            // Larger than the page cache, so SQLite also writes a journal.
            await db.runAsync(
              `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 200)
               INSERT INTO t SELECT ${done + 1}, randomblob(4000) FROM n`
            );
            done++;
          }
        })();
        await new Promise((resume) => setTimeout(resume, wait));
        return done;
      },
      { module: DATABASE_MODULE, wait: delay, start: confirmed }
    );
    await page.reload();
    const [integrity, batches] = await run(page, {
      key: 7,
      sql: [
        'PRAGMA integrity_check',
        'SELECT batch, COUNT(*) AS size FROM t GROUP BY batch ORDER BY batch',
      ],
    });
    expect(integrity).toEqual([{ integrity_check: 'ok' }]);
    // Whole transactions only, and never fewer than were confirmed.
    expect(batches.every((batch) => batch.size === 200)).toBe(true);
    expect(batches.length).toBeGreaterThanOrEqual(confirmed);
    confirmed = batches.length;
  }
  expect(confirmed).toBeGreaterThan(0);
});

test('two windows encrypting at the same time share one result', async ({
  page,
}) => {
  await openBlankPage(page);
  await run(page, { sql: CREATE });
  await page.reload();
  const second = await page.context().newPage();
  await openBlankPage(second);

  const add = (id: number) => ({
    key: 7,
    sql: [`INSERT INTO t VALUES (${id}, 'window')`],
  });
  await Promise.all([run(page, add(30001)), run(second, add(30002))]);
  expect(
    await run(second, {
      key: 7,
      sql: ['SELECT COUNT(*) AS count FROM t', 'PRAGMA integrity_check'],
    })
  ).toEqual([[{ count: 20002 }], [{ integrity_check: 'ok' }]]);
  await second.close();
});
