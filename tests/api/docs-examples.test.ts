import { createServer, type Server } from 'node:http';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  API_EXAMPLES,
  requestCode,
  type ApiExample,
} from '../../apps/landing/src/lib/api-examples';
import { addDaysToDateOnly } from '../../packages/shared/src';

const ING_CSV = [
  '"Datum";"Naam / Omschrijving";"Rekening";"Tegenrekening";"Code";"Af Bij";"Bedrag (EUR)";"Mutatiesoort";"Mededelingen";"Saldo na mutatie";"Tag"',
  '"20261115";"Albert Heijn 1234";"NL91INGB0123456789";"";"BA";"Af";"45,50";"Betaalautomaat";"Pasvolgnr: 001";"954,50";""',
].join('\n');

/** Field names and types; null fits every type, lists are judged by item one. */
function differences(documented: unknown, real: unknown, at = 'answer') {
  const found: string[] = [];
  if (documented === null || real === null) return found;
  if (Array.isArray(documented)) {
    if (!Array.isArray(real)) return [`${at}: is not a list`];
    if (documented.length > 0 && real.length === 0) {
      return [`${at}: the real list is empty, so it proves nothing`];
    }
    if (documented.length > 0) {
      found.push(...differences(documented[0], real[0], `${at}[]`));
    }
    return found;
  }
  if (typeof documented !== typeof real) {
    return [`${at}: documented ${typeof documented}, really ${typeof real}`];
  }
  if (typeof documented !== 'object') return found;
  const [left, right] = [documented, real] as Record<string, unknown>[];
  for (const key of new Set([...Object.keys(left), ...Object.keys(right)])) {
    if (!(key in right)) found.push(`${at}.${key}: does not exist`);
    else if (!(key in left)) found.push(`${at}.${key}: is not documented`);
    else found.push(...differences(left[key], right[key], `${at}.${key}`));
  }
  return found;
}

describe('examples in the API guides', () => {
  let app: Server;
  let headers: Record<string, string>;
  let ids: { category: number; transaction: string; account: number };
  let contactIds: number[];

  beforeAll(async () => {
    process.env.RATE_LIMIT_MAX_REQUESTS = '10000';
    process.env.RATE_LIMIT_SENSITIVE_MAX_REQUESTS = '10000';
    const mod = await import('../../apps/api/src/app.js');
    app = createServer(mod.default);
    await new Promise<void>((resolve, reject) => {
      app.once('error', reject);
      app.listen(0, '127.0.0.1', resolve);
    });
    const profile = await request(app)
      .post('/api/profiles')
      .send({ name: 'Docs', type: 'personal' });
    headers = { 'X-Profile-ID': profile.body.data.id };
    await request(app)
      .post(`/api/profiles/${profile.body.data.id}/seed-demo`)
      .send({ language: 'en' })
      .expect(200);
    const get = async (path: string) =>
      (await request(app).get(path).set(headers)).body.data;
    const [categories, transactions, accounts, contacts] = await Promise.all(
      ['categories', 'transactions?limit=1', 'accounts', 'addressbook'].map(
        (path) => get(`/api/${path}`)
      )
    );
    ids = {
      category: Number(categories[0].id),
      transaction: transactions[0].id,
      account: Number(accounts[0].id),
    };
    contactIds = contacts
      .map((contact: { id: number }) => contact.id)
      .filter((id: number) => id > 0)
      .slice(-2);
  });

  afterAll(async () => {
    if (!app?.listening) return;
    await new Promise<void>((resolve, reject) => {
      app.close((error) => (error ? reject(error) : resolve()));
    });
  });

  // In file order: the examples that delete or merge come after the lists.
  it.each(Object.entries(API_EXAMPLES) as [string, ApiExample][])(
    '%s matches the real answer',
    async (name, example) => {
      const { method, query, body, form, response, status = 200 } = example;
      let { path } = example;
      // The guides use fixed ids and dates; use existing ones here
      if (name === 'transactionsUpdate') {
        path = path.replace(/\d+$/, ids.transaction);
      }
      if (name.startsWith('recurring') && path.split('/').length > 4) {
        const patterns = await request(app).get('/api/recurring').set(headers);
        path = path.replace(
          /recurring\/[^/]+/,
          `recurring/${patterns.body.data[0].id}`
        );
      }
      const today = new Date().toISOString().slice(0, 10);
      const period = {
        startDate: addDaysToDateOnly(today, -60),
        endDate: addDaysToDateOnly(today, 60),
      };
      const sent = body && { ...(body as Record<string, unknown>) };
      if (sent && 'categoryId' in sent) sent.categoryId = ids.category;
      if (sent && 'accountId' in sent) sent.accountId = ids.account;
      if (sent && 'contactIds' in sent) sent.contactIds = contactIds;

      const call = request(app)
        [method.toLowerCase() as 'get'](path)
        .set(headers)
        .query({ ...query, ...(query?.startDate ? period : {}) });
      if (form) {
        call.field(form).attach('file', Buffer.from(ING_CSV), 'ing.csv');
      } else if (sent) {
        call.send(sent);
      }
      const real = await call;

      expect(real.status, JSON.stringify(real.body)).toBe(status);
      expect(differences(response, real.body)).toEqual([]);
    }
  );

  it('writes JavaScript that parses', () => {
    const AsyncFunction = Object.getPrototypeOf(async () => {})
      .constructor as new (code: string) => unknown;
    for (const example of Object.values(API_EXAMPLES)) {
      expect(() => new AsyncFunction(requestCode(example))).not.toThrow();
    }
  });
});
