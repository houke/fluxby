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

const ids = (table: string) =>
  sqlite
    .prepare(`SELECT id FROM ${table} WHERE is_deleted = 0 ORDER BY id`)
    .pluck()
    .all();

beforeEach(async () => {
  sqlite = new SQLite(':memory:');
  sqlite.pragma('foreign_keys=ON');
  sqlite.exec(SCHEMA_SQL);
  for (const m of migrations.filter((m) => m.version >= 6))
    await m.up(db as never);
  sqlite.exec(`
    INSERT INTO users(id,name) VALUES('u','User');
    INSERT INTO profiles(id,user_id,name) VALUES('p','u','Mine'),('q','u','Other');
    INSERT INTO accounts(id,iban,name,profile_id) VALUES('a','NL1','A','p'),('b','NL2','B','p'),('z','NL3','Z','q');
    INSERT INTO categories(id,name,profile_id,parent_id) VALUES('food','Food','p',NULL),('snacks','Snacks','p','food'),('fun','Fun','p',NULL),('private','Private','q',NULL);
    INSERT INTO category_rules(id,pattern,category_id,profile_id) VALUES('rule-food','shop','food','p'),('rule-fun','film','fun','p'),('rule-q','x','private','q');
    INSERT INTO budgets(id,category_id,amount,period,profile_id,start_date) VALUES('budget-food','food',100,'monthly','p','2026-01-01'),('budget-fun','fun',50,'monthly','p','2026-01-01'),('budget-q','private',10,'monthly','q','2026-01-01');
    INSERT INTO transactions(id,date,amount,type,account_id,category_id,profile_id) VALUES
      ('t1','2026-01-01',-5,'expense','a','food','p'),
      ('t2','2026-01-02',-6,'expense','b','fun','p'),
      ('t3','2026-01-03',-7,'expense','z','private','q');
  `);
  vi.stubGlobal('window', {});
  service = createDataService(db as never);
});
afterEach(() => {
  sqlite.close();
  vi.unstubAllGlobals();
});

describe('deleting accounts', () => {
  it('deletes the transactions of that account only', async () => {
    await service.deleteAccount('a');
    expect(ids('accounts')).toEqual(['b', 'z']);
    expect(ids('transactions')).toEqual(['t2', 't3']);
  });

  it('deletes all accounts and transactions of the active profile', async () => {
    expect(await service.deleteAllAccounts()).toEqual({ deleted: 2 });
    expect(ids('accounts')).toEqual(['z']);
    expect(ids('transactions')).toEqual(['t3']);
  });
});

describe('deleting categories', () => {
  const categoryOf = (id: string) =>
    sqlite
      .prepare('SELECT category_id FROM transactions WHERE id = ?')
      .pluck()
      .get(id);

  it('removes its rules and budget and keeps transactions and subcategories', async () => {
    await service.deleteCategory('food');
    expect(ids('categories')).toEqual(['fun', 'private', 'snacks']);
    expect(ids('category_rules')).toEqual(['rule-fun', 'rule-q']);
    expect(ids('budgets')).toEqual(['budget-fun', 'budget-q']);
    expect(ids('transactions')).toEqual(['t1', 't2', 't3']);
    expect(categoryOf('t1')).toBeNull();
    expect(categoryOf('t2')).toBe('fun');
    expect(
      sqlite
        .prepare("SELECT parent_id FROM categories WHERE id = 'snacks'")
        .pluck()
        .get()
    ).toBeNull();
  });

  it('removes everything about categories in the active profile only', async () => {
    expect(await service.deleteAllCategories()).toEqual({ deleted: 3 });
    expect(ids('categories')).toEqual(['private']);
    expect(ids('category_rules')).toEqual(['rule-q']);
    expect(ids('budgets')).toEqual(['budget-q']);
    expect(categoryOf('t2')).toBeNull();
    expect(categoryOf('t3')).toBe('private');
  });
});
