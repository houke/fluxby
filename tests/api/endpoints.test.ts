import { readFileSync, readdirSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

type Spec = {
  servers: { url: string }[];
  paths: Record<string, Record<string, unknown>>;
};
const spec = JSON.parse(
  readFileSync('apps/landing/public/openapi.json', 'utf8')
) as Spec;

const ING_CSV = [
  '"Datum";"Naam / Omschrijving";"Rekening";"Tegenrekening";"Code";"Af Bij";"Bedrag (EUR)";"Mutatiesoort";"Mededelingen";"Saldo na mutatie";"Tag"',
  '"20261115";"Albert Heijn 1234";"NL91INGB0123456789";"";"BA";"Af";"45,50";"Betaalautomaat";"Pasvolgnr: 001";"954,50";""',
  '"20261116";"Spaarrekening";"NL91INGB0123456789";"NL20INGB0001234567";"GT";"Af";"60,00";"Online bankieren";"Sparen";"894,50";""',
].join('\n');

describe('API endpoints on a new database', () => {
  let app: Server;
  let profileId: string;
  const headers = () => ({ 'X-Profile-ID': profileId });

  beforeAll(async () => {
    // These tests send more requests than the default limits allow.
    process.env.RATE_LIMIT_MAX_REQUESTS = '10000';
    process.env.RATE_LIMIT_SENSITIVE_MAX_REQUESTS = '10000';
    const mod = await import('../../apps/api/src/app.js');
    app = createServer(mod.default);
    await new Promise<void>((resolve, reject) => {
      app.once('error', reject);
      app.listen(0, '127.0.0.1', resolve);
    });
    const created = await request(app)
      .post('/api/profiles')
      .set('X-Language', 'en')
      .send({ name: 'Endpoints', type: 'personal' });
    profileId = created.body.data.id;
    await request(app)
      .post(`/api/profiles/${profileId}/seed-demo`)
      .send({ language: 'en' })
      .expect(200);
  });

  afterAll(async () => {
    if (!app?.listening) return;
    await new Promise<void>((resolve, reject) => {
      app.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it('describes every route in the OpenAPI specification', () => {
    const normalize = (path: string) =>
      path.replace(/\{[^}]+\}|:\w+/g, '{}').replace(/\/$/, '');
    const described = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.keys(methods).map((method) => `${method} ${normalize(path)}`)
    );
    const routes = readdirSync('apps/api/src/routes').flatMap((file) => {
      const source = readFileSync(`apps/api/src/routes/${file}`, 'utf8');
      const base = `/api/${file.replace('.ts', '')}`;
      return [
        ...source.matchAll(
          /router\s*\.(get|post|put|patch|delete)\(\s*['"]([^'"]*)['"]/g
        ),
      ].map(([, method, path]) => `${method} ${normalize(base + path)}`);
    });
    expect([...new Set(described)].sort()).toEqual([...new Set(routes)].sort());
    // The paths include /api, so the server address must not.
    expect(spec.servers[0].url).not.toMatch(/\/api\/?$/);
  });

  it('answers every read request without a server error', async () => {
    const failures: string[] = [];
    for (const [path, methods] of Object.entries(spec.paths)) {
      if (!methods.get) continue;
      // Without optional parameters, with a date range, and for a missing item
      for (const query of [
        '',
        '?startDate=2026-01-01&endDate=2026-12-31&merchant=albert',
      ]) {
        for (const id of path.includes('{') ? ['1', '999999'] : ['']) {
          const url = path.replace(/\{[^}]+\}/g, id) + query;
          const response = await request(app).get(url).set(headers());
          if (response.status >= 500) {
            failures.push(`${url}: ${JSON.stringify(response.body)}`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });

  it('detects, confirms and dismisses recurring payments', async () => {
    const detect = await request(app)
      .post('/api/recurring/detect')
      .set(headers());
    expect(detect.status).toBe(200);
    const list = await request(app).get('/api/recurring').set(headers());
    const [first, second] = list.body.data;
    await request(app)
      .post(`/api/recurring/${first.id}/confirm`)
      .set(headers())
      .expect(200);
    await request(app)
      .post(`/api/recurring/${second.id}/dismiss`)
      .set(headers())
      .expect(200);
    const after = await request(app).get('/api/recurring').set(headers());
    const ids = after.body.data.map((pattern: { id: string }) => pattern.id);
    expect(ids).toContain(first.id);
    expect(ids).not.toContain(second.id);
  });

  it('imports an ING file without touching another profile', async () => {
    const other = await request(app)
      .post('/api/profiles')
      .send({ name: 'Other', type: 'personal' });
    const otherHeaders = { 'X-Profile-ID': other.body.data.id };
    const account = await request(app)
      .post('/api/accounts')
      .set(otherHeaders)
      .send({ iban: 'NL20INGB0009876543', name: 'Other account' })
      .expect(201);
    const transaction = await request(app)
      .post('/api/transactions')
      .set(otherHeaders)
      .send({
        date: '2026-11-01',
        amount: -10,
        type: 'expense',
        accountId: account.body.data.id,
      })
      .expect(201);
    const { run } = await import('../../apps/api/src/db/index.js');
    // Pays an account that the import below creates in the first profile
    run('UPDATE transactions SET opposing_account_iban = ? WHERE id = ?', [
      'NL91INGB0123456789',
      Number(transaction.body.id),
    ]);

    const response = await request(app)
      .post('/api/import/csv')
      .set(headers())
      .field('bank', 'ing')
      .attach('file', Buffer.from(ING_CSV), 'ing.csv');
    expect(response.status, JSON.stringify(response.body)).toBe(200);
    expect(response.body.data.imported).toBe(2);

    const untouched = await request(app)
      .get(`/api/transactions/${transaction.body.id}`)
      .set(otherHeaders);
    expect(untouched.body.data.type).toBe('expense');

    // Every profile has its own category for transfers
    await request(app)
      .patch(`/api/transactions/${transaction.body.id}`)
      .set(otherHeaders)
      .send({ type: 'transfer' })
      .expect(200);
    const transfer = await request(app)
      .get(`/api/transactions/${transaction.body.id}`)
      .set(otherHeaders);
    const categories = await request(app)
      .get('/api/categories')
      .set(otherHeaders);
    expect(
      categories.body.data.map((category: { id: string }) => category.id)
    ).toContain(transfer.body.data.categoryId);
  });

  it('reports a duplicate IBAN, a missing rule and an unknown endpoint', async () => {
    const duplicate = await request(app)
      .post('/api/accounts')
      .set(headers())
      .send({ iban: 'NL20INGB0009876543', name: 'Duplicate' });
    expect(duplicate.status).toBe(409);
    expect(duplicate.body.success).toBe(false);

    await request(app)
      .post('/api/categories/rules/999999/apply')
      .set(headers())
      .expect(404);

    const unknown = await request(app).get('/api/nope');
    expect(unknown.status).toBe(404);
    expect(unknown.body).toEqual({
      success: false,
      error: 'Endpoint not found',
    });
  });
});
