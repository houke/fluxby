import type { AsyncDatabaseConnection } from '@fluxby/database';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SQLite from 'better-sqlite3';
import { SCHEMA_SQL } from '../../packages/database/src/schema';
import { migrations } from '../../packages/database/src/migrations';

vi.mock('@fluxby/database', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  isSettingsCacheInitialized: () => true,
  readFromOPFSSync: () => 'p',
}));
import { formatAxisAmount, toExpenseBars } from '@/lib/chart';
import { createDataService } from '@/lib/data-service';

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

beforeEach(async () => {
  sqlite = new SQLite(':memory:');
  sqlite.exec(SCHEMA_SQL);
  for (const m of migrations.filter((m) => m.version >= 6))
    await m.up(db as never);
  sqlite.exec(`
    INSERT INTO users(id,name) VALUES('u','User');
    INSERT INTO profiles(id,user_id,name) VALUES('p','u','Mine'),('q','u','Other');
    INSERT INTO accounts(id,iban,name,profile_id) VALUES('a','NL1','A','p'),('z','NL3','Z','q');
    INSERT INTO transactions(id,date,amount,type,merchant_name,opposing_account_name,opposing_account_iban,account_id,profile_id,is_deleted) VALUES
      ('1','2026-01-01',-5,'expense',NULL,'Shop','PSP','a','p',0),
      ('2','2026-01-01',-6,'expense',NULL,'SHOP','PSP','a','p',0),
      ('3','2026-02-01',-7,'expense',NULL,'Shop','PSP','a','p',0),
      ('4','2026-02-02',-20,'expense',NULL,'Cinema','PSP','a','p',0),
      ('5','2026-03-02',-20,'expense',NULL,'Cinema','PSP','a','p',0),
      ('6','2026-01-05',-3,'expense','Bakery',NULL,NULL,'a','p',0),
      ('7','2026-01-06',-4,'expense','Bakery',NULL,NULL,'a','p',0),
      ('8','2026-01-07',-99,'expense',NULL,'Shop','PSP','a','p',1),
      ('9','2026-01-08',-1,'expense',NULL,'One','GONE','a','p',1),
      ('10','2026-01-08',-1,'expense',NULL,'Two','GONE','a','p',1),
      ('11','2026-01-08',-1,'expense',NULL,'Shop','PSP','z','q',0),
      ('12','2026-01-09',-1,'expense',NULL,'Landlord','SINGLE','a','p',0);
  `);
  vi.stubGlobal('window', {});
  service = createDataService(db as never);
});
afterEach(() => {
  sqlite.close();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('recurring payments', () => {
  it('give every merchant its own price history with a fixed number of queries', async () => {
    const queries = vi.spyOn(db, 'queryAsync');
    const payments = await service.getRecurringPaymentsFromTransactions(
      '2026-01-01',
      '2026-12-31'
    );
    expect(queries).toHaveBeenCalledTimes(2);
    expect(
      Object.fromEntries(
        payments.map((p) => [p.merchantName?.toLowerCase(), p.priceHistory])
      )
    ).toEqual({
      shop: [
        { date: '2026-01-01', amount: -11 },
        { date: '2026-02-01', amount: -7 },
      ],
      cinema: [
        { date: '2026-02-02', amount: -20 },
        { date: '2026-03-02', amount: -20 },
      ],
      bakery: [
        { date: '2026-01-05', amount: -3 },
        { date: '2026-01-06', amount: -4 },
      ],
    });
  });
});

describe('shared IBANs', () => {
  it('count merchants without deleted transactions, with a fixed number of queries', async () => {
    const queries = vi.spyOn(db, 'queryAsync');
    const shared = await service.getSharedIbansWithMerchants();
    expect(queries).toHaveBeenCalledTimes(5);
    expect(shared).toHaveLength(1);
    expect(shared[0]).toMatchObject({
      iban: 'PSP',
      merchantCount: 3,
      isMarkedShared: false,
      isPartiallyResolved: false,
    });
    expect(shared[0].merchants).toEqual(
      expect.arrayContaining([
        { name: 'Shop', transactionCount: 2 },
        { name: 'SHOP', transactionCount: 1 },
        { name: 'Cinema', transactionCount: 2 },
      ])
    );
  });

  it('recognise resolved and marked IBANs', async () => {
    sqlite.exec(`
      INSERT INTO address_book(id,iban,name,profile_id) VALUES('c','SINGLE','Landlord','p');
      INSERT INTO contact_ibans(id,contact_id,iban) VALUES('ci','c','SINGLE');
      INSERT INTO shared_ibans(id,iban,provider_name) VALUES('s','PSP','Adyen');
    `);
    const shared = await service.getSharedIbansWithMerchants();
    expect(shared.find(({ iban }) => iban === 'PSP')).toMatchObject({
      isMarkedShared: true,
      providerName: 'Adyen',
    });
    expect(shared.find(({ iban }) => iban === 'SINGLE')).toMatchObject({
      isPartiallyResolved: true,
      merchantCount: 1,
    });
  });
});

describe('expense bars', () => {
  const days = (count: number) =>
    Array.from({ length: count }, (_, index) => ({
      date: new Date(Date.UTC(2024, 0, 1 + index)).toISOString().slice(0, 10),
      expenses: 1,
    }));

  it('stay per day up to a year', () => {
    const input = days(366);
    expect(toExpenseBars(input)).toEqual({ bars: input, perMonth: false });
  });

  it('are added up per month for a longer range', () => {
    const { bars, perMonth } = toExpenseBars(days(400));
    expect(perMonth).toBe(true);
    expect(bars).toHaveLength(14);
    expect(bars[0]).toEqual({ date: '2024-01-01', expenses: 31 });
    expect(bars.reduce((sum, bar) => sum + bar.expenses, 0)).toBe(400);
  });
});

describe('axis amounts', () => {
  it('stay short and distinct', () => {
    expect(
      [0, 750, 1500, 2250, 3000, -556, -2000].map(formatAxisAmount)
    ).toEqual(['€0', '€750', '€1.5k', '€2.25k', '€3k', '-€556', '-€2k']);
  });
});
