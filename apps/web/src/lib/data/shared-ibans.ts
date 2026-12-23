import type { AsyncDatabaseConnection } from '@fluxby/database';

type Db = Pick<AsyncDatabaseConnection, 'queryAsync' | 'runAsync'>;

/** An IBAN without spaces, in capitals. */
export const normalizeIban = (value: string | null | undefined): string =>
  value?.replace(/\s/g, '').toUpperCase() ?? '';

/** The name the bank gave a transaction, comparable between imports. */
export const bankNameKey = (alias: string) =>
  `NULLIF(LOWER(TRIM(COALESCE(NULLIF(TRIM(${alias}.opposing_account_name), ''), ${alias}.merchant_name, ''))), '')`;

const cleanedNameKey = (alias: string) =>
  `NULLIF(LOWER(TRIM(COALESCE(NULLIF(TRIM(${alias}.merchant_name), ''), ${alias}.opposing_account_name, ''))), '')`;

/**
 * True for a group of transactions with the same IBAN but different names.
 * Names that a cleanup rule makes equal count as one.
 */
export const hasSeveralNames = (alias: string) =>
  `MIN(COUNT(DISTINCT ${bankNameKey(alias)}), COUNT(DISTINCT ${cleanedNameKey(alias)})) > 1`;

/**
 * IBANs used by several merchants (payment services such as Adyen or Mollie).
 * A transaction on such an IBAN may only be linked to a contact by name.
 */
export async function findSharedIbans(
  db: Db,
  profileId: string,
  ibans?: string[]
): Promise<Set<string>> {
  if (ibans?.length === 0) return new Set();
  const only = ibans ? JSON.stringify(ibans) : null;
  const rows = await db.queryAsync<{ iban: string }>(
    `SELECT s.iban FROM shared_ibans s
     WHERE s.is_deleted = 0
       ${only ? 'AND s.iban IN (SELECT value FROM json_each(?))' : ''}
     UNION
     SELECT iban FROM (
       SELECT t.opposing_account_iban AS iban FROM transactions t
       WHERE t.profile_id = ? AND t.is_deleted = 0
         AND t.opposing_account_iban IS NOT NULL AND t.opposing_account_iban != ''
         ${only ? 'AND t.opposing_account_iban IN (SELECT value FROM json_each(?))' : ''}
       GROUP BY t.opposing_account_iban
       HAVING ${hasSeveralNames('t')}
     )`,
    only ? [only, profileId, only] : [profileId]
  );
  return new Set(rows.map(({ iban }) => iban));
}

/** Remember an IBAN as shared, also when it was unmarked before. */
export async function markSharedIban(db: Db, iban: string, now: number) {
  const { changes } = await db.runAsync(
    `INSERT INTO shared_ibans (id, iban, created_at, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT(iban) DO UPDATE SET is_deleted = 0, updated_at = excluded.updated_at
     WHERE is_deleted = 1`,
    [crypto.randomUUID(), iban, now, now]
  );
  return changes > 0;
}

/** SQL condition for the transactions that belong to one contact. */
export async function contactTransactionsCondition(
  db: Db,
  profileId: string,
  contactId: string,
  alias: string
): Promise<{ sql: string; params: unknown[] }> {
  const rows = await db.queryAsync<{
    iban: string;
    name: string;
    original_name: string | null;
  }>(
    `SELECT iban, name, original_name FROM address_book
     WHERE id = ? AND profile_id = ? AND is_deleted = 0
     UNION
     SELECT ci.iban, ab.name, ab.original_name FROM contact_ibans ci
     JOIN address_book ab ON ab.id = ci.contact_id
     WHERE ab.id = ? AND ab.profile_id = ? AND ab.is_deleted = 0 AND ci.is_deleted = 0`,
    [contactId, profileId, contactId, profileId]
  );
  // Unknown or deleted contacts have no transactions.
  if (rows.length === 0) return { sql: '1 = 0', params: [] };

  const ibans = rows.map(({ iban }) => iban).filter(Boolean);
  const shared = await findSharedIbans(db, profileId, ibans);
  const { name, original_name } = rows[0];
  return {
    sql: `(${alias}.address_book_id = ? OR (${alias}.address_book_id IS NULL AND (
      ${alias}.opposing_account_iban IN (SELECT value FROM json_each(?))
      OR (${alias}.opposing_account_iban IN (SELECT value FROM json_each(?))
        AND ${bankNameKey(alias)} IN (LOWER(TRIM(?)), LOWER(TRIM(?)))))))`,
    params: [
      contactId,
      JSON.stringify(ibans.filter((iban) => !shared.has(iban))),
      JSON.stringify(ibans.filter((iban) => shared.has(iban))),
      name,
      original_name ?? name,
    ],
  };
}

/**
 * Link imported transactions on shared IBANs: a name that was linked before
 * goes to the same contact, otherwise to a contact with exactly that name.
 * Unknown names stay open, so the user can decide.
 */
export async function linkSharedIbanTransactions(
  db: Db,
  profileId: string,
  transactionIds: string[],
  sharedIbans: Set<string>,
  now: number
) {
  if (sharedIbans.size === 0 || transactionIds.length === 0) return;
  const open = await db.queryAsync<{
    id: string;
    iban: string;
    bank_name: string | null;
    cleaned_name: string | null;
  }>(
    `SELECT t.id, t.opposing_account_iban AS iban,
            ${bankNameKey('t')} AS bank_name, ${cleanedNameKey('t')} AS cleaned_name
     FROM transactions t
     WHERE t.id IN (SELECT value FROM json_each(?))
       AND t.profile_id = ? AND t.address_book_id IS NULL
       AND t.opposing_account_iban IN (SELECT value FROM json_each(?))`,
    [
      JSON.stringify(transactionIds),
      profileId,
      JSON.stringify([...sharedIbans]),
    ]
  );
  if (open.length === 0) return;

  const ibans = JSON.stringify([...new Set(open.map(({ iban }) => iban))]);
  const history = await db.queryAsync<{
    iban: string;
    bank_name: string | null;
    cleaned_name: string | null;
    contact_id: string;
  }>(
    `SELECT t.opposing_account_iban AS iban, ${bankNameKey('t')} AS bank_name,
            ${cleanedNameKey('t')} AS cleaned_name, ab.id AS contact_id
     FROM transactions t
     JOIN address_book ab ON ab.id = t.address_book_id
       AND ab.profile_id = t.profile_id AND ab.is_deleted = 0
     WHERE t.profile_id = ? AND t.is_deleted = 0
       AND t.opposing_account_iban IN (SELECT value FROM json_each(?))
     GROUP BY 1, 2, 3, 4
     ORDER BY MAX(t.date)`,
    [profileId, ibans]
  );
  const contacts = await db.queryAsync<{
    id: string;
    iban: string;
    name: string;
    original_name: string | null;
  }>(
    `SELECT ab.id, ab.iban, LOWER(TRIM(ab.name)) AS name,
            LOWER(TRIM(ab.original_name)) AS original_name
     FROM address_book ab
     WHERE ab.profile_id = ? AND ab.is_deleted = 0
       AND ab.iban IN (SELECT value FROM json_each(?))
     UNION
     SELECT ab.id, ci.iban, LOWER(TRIM(ab.name)), LOWER(TRIM(ab.original_name))
     FROM contact_ibans ci JOIN address_book ab ON ab.id = ci.contact_id
     WHERE ab.profile_id = ? AND ab.is_deleted = 0 AND ci.is_deleted = 0
       AND ci.iban IN (SELECT value FROM json_each(?))`,
    [profileId, ibans, profileId, ibans]
  );

  // Later entries win: exact bank names from the most recent transactions.
  const known = new Map<string, string>();
  const remember = (iban: string, name: string | null, contactId: string) => {
    if (name) known.set(JSON.stringify([iban, name]), contactId);
  };
  for (const c of contacts) remember(c.iban, c.original_name, c.id);
  for (const c of contacts) remember(c.iban, c.name, c.id);
  for (const h of history) remember(h.iban, h.cleaned_name, h.contact_id);
  for (const h of history) remember(h.iban, h.bank_name, h.contact_id);

  const idsByContact = new Map<string, string[]>();
  for (const { id, iban, bank_name, cleaned_name } of open) {
    const contactId =
      known.get(JSON.stringify([iban, bank_name])) ??
      known.get(JSON.stringify([iban, cleaned_name]));
    if (!contactId) continue;
    const ids = idsByContact.get(contactId);
    if (ids) ids.push(id);
    else idsByContact.set(contactId, [id]);
  }
  for (const [contactId, ids] of idsByContact)
    await db.runAsync(
      `UPDATE transactions
       SET address_book_id = ?, updated_at = ?,
           merchant_name = (SELECT name FROM address_book WHERE id = ?)
       WHERE id IN (SELECT value FROM json_each(?))`,
      [contactId, now, contactId, JSON.stringify(ids)]
    );
}
