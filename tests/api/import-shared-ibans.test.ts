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

describe('contacts with several shops on one IBAN', () => {
  const OTHER = 'NL03ADYB0000067890';
  const api = (method: 'get' | 'post' | 'patch', path: string) =>
    request(app)[method](`/api${path}`).set('X-Profile-ID', '1');
  let day = 0;
  const pay = (name: string, amount: number, iban = IBAN, profile = 1) =>
    run(
      `INSERT INTO transactions
         (date, amount, type, description, merchant_name, account_id,
          opposing_account_iban, opposing_account_name, profile_id)
       VALUES (?, ?, 'expense', ?, ?, ?, ?, ?, ?)`,
      [
        `2026-01-${String(++day).padStart(2, '0')}`,
        -amount,
        name,
        name,
        profile,
        iban,
        name,
        profile,
      ]
    );
  const addContact = (
    name: string,
    iban = IBAN,
    originalName: string | null = null,
    profile = 1
  ) => {
    const id = Number(
      run(
        'INSERT INTO address_book (iban, name, original_name, profile_id) VALUES (?, ?, ?, ?)',
        [iban, name, originalName, profile]
      ).lastInsertRowid
    );
    run(
      'INSERT INTO contact_ibans (contact_id, iban, is_primary) VALUES (?, ?, 1)',
      [id, iban]
    );
    return id;
  };
  /** Name from the bank and the contact of every transaction. */
  const links = () =>
    query<{ bank: string; contact: string | null }>(
      `SELECT t.opposing_account_name AS bank, ab.name AS contact
       FROM transactions t LEFT JOIN address_book ab ON ab.id = t.address_book_id
       ORDER BY t.date`
    ).map(({ bank, contact }) => `${bank}: ${contact ?? 'open'}`);

  beforeEach(() => {
    day = 0;
    for (const table of [
      'transactions',
      'contact_ibans',
      'address_book',
      'shared_ibans',
      'accounts',
      'profiles',
    ])
      run(`DELETE FROM ${table}`);
    for (const id of [1, 2]) {
      run('INSERT INTO profiles (id, name, type) VALUES (?, ?, ?)', [
        id,
        `Profile ${id}`,
        'personal',
      ]);
      run(
        'INSERT INTO accounts (id, name, iban, profile_id) VALUES (?, ?, ?, ?)',
        [id, `Account ${id}`, `NL0${id}INGB0000000001`, id]
      );
    }
  });

  it('counts only the own transactions of a contact', async () => {
    const zoo = addContact('Zoo');
    pay('Zoo', 10);
    pay('Museum', 25);

    const list = await api('get', '/addressbook');
    expect(list.body.data[0]).toMatchObject({
      transactionCount: 1,
      totalExpenses: 10,
    });
    const detail = await api('get', `/addressbook/${zoo}`);
    expect(detail.body.data).toMatchObject({
      transactionCount: 1,
      totalExpenses: 10,
    });
    const filtered = await api('get', `/transactions?addressBookId=${zoo}`);
    expect(filtered.body.data).toHaveLength(1);
    const top = await api('get', '/addressbook/top-accounts');
    expect(top.body.data).toMatchObject({
      totalCount: 2,
      accounts: [
        { name: 'Museum', totalAmount: 25, isInAddressBook: false },
        { name: 'Zoo', totalAmount: 10, isInAddressBook: true },
      ],
    });
  });

  it('counts by IBAN, whatever the contact is called, on an ordinary IBAN', async () => {
    addContact('My zoo');
    pay('Zoo', 10);
    pay('ZOO', 5);
    const list = await api('get', '/addressbook');
    expect(list.body.data[0]).toMatchObject({ transactionCount: 2 });
  });

  it('renames only the own transactions of a contact', async () => {
    const zoo = addContact('Zoo');
    pay('Zoo', 10);
    pay('Museum', 25);
    await api('patch', `/addressbook/${zoo}`)
      .send({ name: 'City zoo' })
      .expect(200);
    expect(links()).toEqual(['Zoo: City zoo', 'Museum: open']);
    expect(
      query('SELECT merchant_name FROM transactions ORDER BY date')
    ).toEqual([{ merchant_name: 'City zoo' }, { merchant_name: 'Museum' }]);
  });

  it('adds one shop without taking the others', async () => {
    pay('Zoo', 10);
    pay('Museum', 25);
    const added = await api('post', '/addressbook').send({
      iban: IBAN,
      name: 'City zoo',
      originalName: 'Zoo',
    });
    expect(added.status).toBe(201);
    expect(links()).toEqual(['Zoo: City zoo', 'Museum: open']);
  });

  it('merges contacts without touching other shops', async () => {
    const zoo = addContact('Zoo');
    const park = addContact('Park', OTHER);
    pay('Zoo', 10);
    pay('Museum', 25);
    pay('Park', 5, OTHER);
    const merged = await api('post', '/addressbook/merge').send({
      contactIds: [park, zoo, zoo],
      name: 'Outings',
    });
    expect(merged.body.data).toMatchObject({ mergedCount: 1, ibansAdded: 1 });
    expect(links()).toEqual(['Zoo: Outings', 'Museum: open', 'Park: Outings']);
  });

  it('merges contacts with the same name within one profile', async () => {
    addContact('Zoo');
    addContact('zoo', OTHER);
    addContact('Zoo', IBAN, null, 2);
    pay('Zoo', 10);
    pay('Zoo', 5, OTHER);
    const merged = await api('post', '/import/merge-duplicate-names');
    expect(merged.body.data).toEqual({ duplicateGroups: 1, entriesMerged: 1 });
    expect(links()).toEqual(['Zoo: Zoo', 'Zoo: Zoo']);
    expect(
      query('SELECT profile_id FROM address_book ORDER BY profile_id')
    ).toEqual([{ profile_id: 1 }, { profile_id: 2 }]);
  });

  it('splits off the main IBAN with only the own transactions', async () => {
    const zoo = addContact('Zoo');
    addContact('Museum');
    run(
      'INSERT INTO contact_ibans (contact_id, iban, is_primary) VALUES (?, ?, 0)',
      [zoo, OTHER]
    );
    pay('Zoo', 10);
    pay('Museum', 25);
    pay('Zoo shop', 5, OTHER);
    const split = await api('post', '/addressbook/split').send({
      contactId: zoo,
      mappings: [
        { iban: IBAN, name: 'Zoo tickets' },
        { iban: OTHER, name: 'Zoo' },
      ],
    });
    expect(split.body.data).toMatchObject({
      created: [expect.any(Number)],
      merged: [],
      keptOnOriginal: [OTHER],
    });
    const list = await api('get', '/addressbook');
    expect(
      list.body.data.map((contact: Record<string, unknown>) => [
        contact.name,
        contact.iban,
        contact.transactionCount,
      ])
    ).toEqual([
      ['Museum', IBAN, 1],
      ['Zoo', OTHER, 1],
      ['Zoo tickets', IBAN, 1],
    ]);
  });

  it('keeps every transaction when all IBANs are split off', async () => {
    const zoo = addContact('Zoo');
    pay('Zoo', 10);
    await api('post', '/addressbook/split')
      .send({ contactId: zoo, mappings: [{ iban: IBAN, name: 'Park' }] })
      .expect(200);
    expect(names()).toEqual(['Park']);
    expect(links()).toEqual(['Zoo: Park']);
  });

  it('links a generic CSV and leaves the shops on a new shared IBAN open', async () => {
    const csv = [
      'date;amount;name;iban',
      `2026-01-01;-10;Zoo;${IBAN}`,
      `2026-01-02;-25;Museum;${IBAN}`,
      `2026-01-03;-5;Park;${OTHER}`,
    ].join('\n');
    const imported = await api('post', '/import/generic/import')
      .field(
        'mapping',
        JSON.stringify({
          date: 'date',
          amount: 'amount',
          description: 'name',
          counterparty: 'iban',
        })
      )
      .attach('file', Buffer.from(csv), 'test.csv');
    expect(imported.body).toMatchObject({ success: true });
    expect(names()).toEqual(['Park']);
    expect(isShared()).toBe(true);
    expect(links()).toEqual(['Zoo: open', 'Museum: open', 'Park: Park']);
  });

  it('fills the address book per profile and skips shared IBANs', async () => {
    pay('Zoo', 10);
    pay('Museum', 25);
    pay('Park', 5, OTHER);
    addContact('Other profile', OTHER, null, 2);
    const filled = await api('post', '/import/backfill-addressbook');
    expect(filled.body.data).toMatchObject({ found: 2, added: 1 });
    expect(names()).toEqual(['Other profile', 'Park']);
  });
});
