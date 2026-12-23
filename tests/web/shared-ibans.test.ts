import type { AsyncDatabaseConnection } from '@fluxby/database';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SQLite from 'better-sqlite3';
import { SCHEMA_SQL } from '../../packages/database/src/schema';
import { migrations } from '../../packages/database/src/migrations';
import { migration024 } from '../../packages/database/src/migrations/024_repair_contact_links';

vi.mock('@fluxby/database', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  isSettingsCacheInitialized: () => true,
  readFromOPFSSync: () => 'p',
}));
import { groupMerchants } from '@/lib/shared-iban-groups';
import { createDataService } from '@/lib/data-service';

const PSP = 'NL00PSP';
const mapping = {
  date: 'date',
  amount: 'amount',
  description: 'name',
  counterparty: 'iban',
};
let sqlite: SQLite.Database;
let service: ReturnType<typeof createDataService>;

const db = {
  execAsync: async (sql: string) => {
    sqlite.exec(sql);
  },
  queryAsync: async <T>(sql: string, params: unknown[] = []) =>
    sqlite.prepare(sql).all(...params) as T[],
  queryOneAsync: async <T>(sql: string, params: unknown[] = []) =>
    (sqlite.prepare(sql).get(...params) as T | undefined) ?? null,
  runAsync: async (sql: string, params: unknown[] = []) => {
    const result = sqlite.prepare(sql).run(...params);
    return { changes: result.changes, lastInsertRowId: 0 };
  },
  transactionAsync: async <T>(
    fn: (connection: AsyncDatabaseConnection) => Promise<T>
  ) => fn(db as unknown as AsyncDatabaseConnection),
};

let day = 0;
/** Import one row per name, like a later bank export would. */
const importNames = (names: string[], iban = PSP) => {
  const rows = names.map((name) => {
    day += 1;
    const date = new Date(Date.UTC(2026, 0, day)).toISOString().slice(0, 10);
    return `${date};-${day},50;${iban};${name}`;
  });
  return service.importCsv(['date;amount;iban;name', ...rows].join('\n'), {
    accountId: 'a',
    mapping,
    expectedProfileId: 'p',
  } as never);
};
/** Which contact does every bank name belong to? */
const links = () =>
  Object.fromEntries(
    (
      sqlite
        .prepare(
          `SELECT t.opposing_account_name AS name,
                  GROUP_CONCAT(DISTINCT COALESCE(ab.name || CASE ab.is_deleted WHEN 1 THEN ' (deleted)' ELSE '' END, '-')) AS contact
           FROM transactions t LEFT JOIN address_book ab ON ab.id = t.address_book_id
           GROUP BY t.opposing_account_name`
        )
        .all() as Array<{ name: string; contact: string }>
    ).map(({ name, contact }) => [name, contact])
  );
const contacts = async () =>
  (await service.getAddressBookContacts()) as Array<{
    id: string;
    name: string;
    ibans: string[];
    transaction_count: number;
  }>;
const contactId = async (name: string) =>
  (await contacts()).find((c) => c.name === name)?.id ?? '';
const open = async () =>
  Object.fromEntries(
    (await service.getSharedIbansWithMerchants()).map((s) => [
      s.iban,
      s.merchants.map((m) => m.name).sort(),
    ])
  );

beforeEach(async () => {
  day = 0;
  sqlite = new SQLite(':memory:');
  sqlite.exec(SCHEMA_SQL);
  for (const m of migrations.filter((m) => m.version >= 6))
    await m.up(db as never);
  sqlite.exec(`
    INSERT INTO users(id,name) VALUES('u','User');
    INSERT INTO profiles(id,user_id,name) VALUES('p','u','Mine');
    INSERT INTO accounts(id,iban,name,profile_id) VALUES('a','NL1','A','p');
  `);
  vi.stubGlobal('window', {});
  service = createDataService(db as never);
});
afterEach(() => {
  sqlite.close();
  vi.unstubAllGlobals();
});

describe('importing transactions', () => {
  it('keeps a contact that the user renamed', async () => {
    await importNames(['Bakery 1234'], 'NL9');
    await service.updateAddressBookEntry(await contactId('Bakery 1234'), {
      name: 'My bakery',
    });
    await importNames(['Bakery 1234'], 'NL9');
    expect((await contacts()).map((c) => c.name)).toEqual(['My bakery']);
    expect(links()).toEqual({ 'Bakery 1234': 'My bakery' });
    expect(await open()).toEqual({});
  });

  it('keeps the contact when a second shop appears on its IBAN', async () => {
    await importNames(['Shop']);
    await importNames(['Cinema']);
    expect(links()).toEqual({ Shop: 'Shop', Cinema: '-' });
    expect(await open()).toEqual({ [PSP]: ['Cinema'] });
  });

  it('does not see different capitals as different shops', async () => {
    await importNames(['Shop', 'SHOP ']);
    expect(await open()).toEqual({});
    expect(await contacts()).toHaveLength(1);
  });

  it('links a known shop on a shared IBAN and leaves a new one open', async () => {
    await importNames(['Shop', 'Shop BV', 'Cinema']);
    await service.resolveSharedIban(PSP, 'My shop', ['Shop', 'Shop BV']);
    await importNames(['Shop', 'SHOP BV', 'Cinema', 'Zoo']);
    expect(links()).toEqual({
      Shop: 'My shop',
      'Shop BV': 'My shop',
      'SHOP BV': 'My shop',
      Cinema: '-',
      Zoo: '-',
    });
    expect(await open()).toEqual({ [PSP]: ['Cinema', 'Zoo'] });
  });
});

describe('processing a shared IBAN', () => {
  beforeEach(() => importNames(['Shop', 'Shop', 'Cinema', 'Zoo']));

  it('adding one shop by hand leaves the others alone', async () => {
    await service.createAddressBookEntry({ iban: PSP, name: 'Shop' });
    await service.createAddressBookEntry({
      iban: PSP,
      name: 'Movies',
      originalName: 'Cinema',
    } as never);
    expect(links()).toEqual({ Shop: 'Shop', Cinema: 'Movies', Zoo: '-' });
    expect(await open()).toEqual({ [PSP]: ['Zoo'] });
  });

  it('linking the IBAN to an existing contact only takes that shop', async () => {
    const { data } = await service.createAddressBookEntry({
      iban: 'NL5',
      name: 'Movies',
    });
    await (
      service.addContactIban as (
        id: string,
        iban: string,
        name: string
      ) => Promise<unknown>
    )(data.id, PSP, 'Cinema');
    expect(links()).toEqual({ Shop: '-', Cinema: 'Movies', Zoo: '-' });
    await importNames(['Zoo', 'Cinema']);
    expect(links()).toEqual({ Shop: '-', Cinema: 'Movies', Zoo: '-' });
  });

  it('a deleted contact can be added again', async () => {
    await service.resolveSharedIban(PSP, 'Shop', ['Shop']);
    await service.deleteAddressBookEntry(await contactId('Shop'));
    expect(links()).toMatchObject({ Shop: '-' });
    expect(await open()).toEqual({ [PSP]: ['Cinema', 'Shop', 'Zoo'] });
    await service.resolveSharedIban(PSP, 'Shop', ['Shop']);
    expect(links()).toMatchObject({ Shop: 'Shop' });
  });

  it('shows and counts only the transactions of the contact itself', async () => {
    await service.resolveSharedIban(PSP, 'Shop', ['Shop']);
    const movies = await service.createAddressBookEntry({
      iban: 'NL5',
      name: 'Movies',
    });
    await service.resolveSharedIban(PSP, 'Movies', ['Cinema'], movies.data.id);
    const id = await contactId('Shop');
    expect(await service.getTransactionsForContact(id)).toHaveLength(2);
    for (const [contact, count] of [
      [id, 2],
      [movies.data.id, 1],
    ] as const)
      expect(
        await service.getTransactions({ addressBookId: contact } as never)
      ).toHaveLength(count);
    const top = await service.getTopAccounts(10, 'expense');
    expect(
      Object.fromEntries(top.accounts.map((a) => [a.name, a.transactionCount]))
    ).toEqual({ Shop: 2, Movies: 1 });
  });

  it('merging contacts moves only their own transactions and IBANs', async () => {
    await service.resolveSharedIban(PSP, 'Shop', ['Shop']);
    await importNames(['Shop direct'], 'NL7');
    await service.mergeContacts([
      await contactId('Shop direct'),
      await contactId('Shop'),
    ]);
    expect(links()).toEqual({
      'Shop direct': 'Shop direct',
      Shop: 'Shop direct',
      Cinema: '-',
      Zoo: '-',
    });
    expect((await contacts())[0].ibans.sort()).toEqual(['NL7', PSP].sort());
    expect(
      sqlite
        .prepare(
          "SELECT DISTINCT COALESCE(merchant_name, 'Zoo') AS name FROM transactions WHERE opposing_account_name = 'Zoo'"
        )
        .all()
    ).toEqual([{ name: 'Zoo' }]);
  });

  it('skips transactions without a name', async () => {
    sqlite.exec(
      `UPDATE transactions SET opposing_account_name = NULL, merchant_name = NULL WHERE opposing_account_name = 'Zoo'`
    );
    expect(await open()).toEqual({ [PSP]: ['Cinema', 'Shop'] });
  });

  it('rescanning reports what it found', async () => {
    sqlite.exec('DELETE FROM shared_ibans');
    const detect = () =>
      (
        service as unknown as { detectSharedIbans: () => Promise<unknown> }
      ).detectSharedIbans();
    expect(await detect()).toEqual({ detected: 1, addedToShared: 1 });
    expect(await detect()).toEqual({ detected: 1, addedToShared: 0 });
  });
});

describe('suggested contacts', () => {
  it('offers the transactions of a deleted contact again', async () => {
    await importNames(['Bakery'], 'NL9');
    await importNames(['Florist'], 'NL8');
    expect(await service.getSuggestedContacts()).toEqual([]);
    await service.deleteAddressBookEntry(await contactId('Bakery'));
    expect(await service.getSuggestedContacts()).toMatchObject([
      { iban: 'NL9', name: 'Bakery', transactionCount: 1 },
    ]);
  });
});

describe('splitting a contact', () => {
  const split = (id: string, ibans: string[], names: string[]) =>
    (
      service as unknown as {
        splitContact: (
          id: string,
          ibans: string[],
          names: string[]
        ) => Promise<{ newContacts: unknown[] }>;
      }
    ).splitContact(id, ibans, names);

  it('moves the transactions and never loses the contact', async () => {
    await importNames(['Store'], 'NL7');
    await importNames(['Store'], 'NL8');
    const id = await contactId('Store');
    expect(
      (await split(id, ['NL7', 'NL8'], ['Store', 'Store'])).newContacts
    ).toHaveLength(0);
    expect(await contacts()).toHaveLength(1);

    expect(
      (await split(id, ['NL7', 'NL8'], ['Store', 'Outlet'])).newContacts
    ).toHaveLength(1);
    expect(
      Object.fromEntries(
        (await contacts()).map((c) => [c.name, [c.ibans, c.transaction_count]])
      )
    ).toEqual({ Store: [['NL7'], 1], Outlet: [['NL8'], 1] });
  });
});

describe('names offered for the address book', () => {
  it('only groups names that look alike', () => {
    const groups = groupMerchants(
      ['Bol.com', 'Cinema', 'Zoo', 'Jansen Fietsen', 'Jansen Fietsen BV'].map(
        (name, index) => ({ name, transactionCount: index + 1 })
      )
    );
    expect(
      groups.map((g) => [g.entries.map((e) => e.name), g.isSplit])
    ).toEqual([
      [['Jansen Fietsen', 'Jansen Fietsen BV'], false],
      [['Bol.com'], true],
      [['Cinema'], true],
      [['Zoo'], true],
    ]);
    expect(groups[0].editedName).toBe('Jansen Fietsen BV');
  });
});

describe('demo data', () => {
  it('links ordinary contacts and only lists the payment services', async () => {
    // Categories are seeded separately and do not matter here.
    sqlite.pragma('foreign_keys = OFF');
    await service.createDemoData('p', 'en');
    expect((await contacts()).filter((c) => c.transaction_count === 0)).toEqual(
      []
    );
    const shared = await service.getSharedIbansWithMerchants();
    expect(shared.length).toBeGreaterThan(0);
    expect(shared.every((s) => s.isMarkedShared)).toBe(true);
  });
});

describe('repairing data of earlier versions', () => {
  it('restores contacts deleted by an import and removes wrong links', async () => {
    sqlite.exec(`
      INSERT INTO shared_ibans(id,iban,created_at,updated_at) VALUES
        ('s1','${PSP}',100,100),('s2','NL9',200,200);
      INSERT INTO address_book(id,iban,name,original_name,profile_id,is_deleted,created_at,updated_at) VALUES
        ('shop','${PSP}','My shop','Shop','p',0,1,1),
        ('bakery','NL9','My bakery',NULL,'p',1,1,200),
        ('gone','NL8','Gone',NULL,'p',1,1,300),
        ('demo','NL7','Demo shop',NULL,'p',0,1,1);
    `);
    const add = sqlite.prepare(
      `INSERT INTO transactions(id,date,amount,type,merchant_name,opposing_account_name,opposing_account_iban,account_id,profile_id,address_book_id,created_at,updated_at)
       VALUES(?,'2026-01-01',-1,'expense',?,?,?,'a','p',?,10,?)`
    );
    add.run('8', 'Demo shop', 'Demo shop', 'NL7', null, 10);
    add.run('1', 'My shop', 'Shop', PSP, 'shop', 50);
    add.run('2', 'My shop', 'Shop BV', PSP, 'shop', 50);
    add.run('3', 'Shop BV', 'Shop BV', PSP, 'shop', 10);
    add.run('4', 'Shop', 'Shop', PSP, 'shop', 10);
    add.run('5', 'Cinema', 'Cinema', PSP, 'shop', 10);
    add.run('6', 'Bakery', 'Bakery', 'NL9', 'bakery', 10);
    add.run('7', 'Gone', 'Gone', 'NL8', 'gone', 10);
    await migration024.up(db as never);
    expect(links()).toEqual({
      Shop: 'My shop',
      'Shop BV': 'My shop',
      Cinema: '-',
      Bakery: 'My bakery',
      Gone: '-',
      'Demo shop': 'Demo shop',
    });
  });
});
