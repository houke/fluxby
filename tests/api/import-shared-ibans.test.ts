import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../../apps/api/src/app';
import { query, run } from '../../apps/api/src/db';

const IBAN = 'NL02ADYB0000012345';
const names = () =>
  query<{ name: string }>('SELECT name FROM address_book ORDER BY name').map(
    ({ name }) => name
  );
const isShared = () =>
  query('SELECT id FROM shared_ibans WHERE iban = ?', [IBAN]).length > 0;

const importIng = async (...rows: [date: string, name: string][]) => {
  const csv = [
    '"Datum";"Naam / Omschrijving";"Rekening";"Tegenrekening";"Code";"Af Bij";"Bedrag (EUR)";"Mutatiesoort";"Mededelingen"',
    ...rows.map(
      ([date, name]) =>
        `"${date}";"${name}";"NL01INGB0000000001";"${IBAN}";"BA";"Af";"10,00";"Betaalautomaat";"${name}"`
    ),
  ].join('\n');
  const response = await request(app)
    .post('/api/import/csv')
    .set('X-Profile-ID', '1')
    .attach('file', Buffer.from(csv), 'ing.csv');
  expect(response.body).toMatchObject({ success: true });
};

describe('contacts on shared IBANs', () => {
  beforeEach(() => {
    for (const table of [
      'transactions',
      'contact_ibans',
      'address_book',
      'shared_ibans',
      'accounts',
      'profiles',
    ])
      run(`DELETE FROM ${table}`);
    run("INSERT INTO profiles (id, name, type) VALUES (1, 'Test', 'personal')");
    // An older contact without a row in contact_ibans.
    run(
      "INSERT INTO address_book (iban, name, profile_id) VALUES (?, 'My cinema', 1)",
      [IBAN]
    );
  });

  it('keeps a renamed contact and links its transactions', async () => {
    await importIng(['20260101', 'Corner Cinema']);
    expect(names()).toEqual(['My cinema']);
    expect(isShared()).toBe(false);
    expect(
      query('SELECT id FROM transactions WHERE address_book_id IS NOT NULL')
    ).toHaveLength(1);
  });

  it('links only known names once the IBAN is shared', async () => {
    await importIng(['20260101', 'Corner Cinema']);
    await importIng(['20260102', 'Corner Cinema'], ['20260103', 'City Museum']);
    expect(names()).toEqual(['My cinema']);
    expect(isShared()).toBe(true);
    expect(
      query(
        `SELECT opposing_account_name AS name, address_book_id IS NOT NULL AS linked
         FROM transactions ORDER BY date`
      )
    ).toEqual([
      { name: 'Corner Cinema', linked: 1 },
      { name: 'Corner Cinema', linked: 1 },
      { name: 'City Museum', linked: 0 },
    ]);
  });

  it('keeps contacts when an IBAN is marked or detected as shared', async () => {
    await request(app)
      .post('/api/addressbook/shared-ibans')
      .set('X-Profile-ID', '1')
      .send({ iban: IBAN })
      .expect(201);
    run("UPDATE address_book SET original_name = 'Corner Cinema'");
    await importIng(['20260101', 'Corner Cinema'], ['20260102', 'City Museum']);
    const detected = await request(app)
      .post('/api/addressbook/detect-shared')
      .set('X-Profile-ID', '1');
    expect(detected.body.data).toMatchObject({
      detected: 1,
      removedFromAddressBook: 0,
    });
    expect(names()).toEqual(['My cinema']);
  });
});
