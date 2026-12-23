import { db, query, queryOne, run } from '../db/index.js';

/**
 * Which contact a transaction belongs to.
 *
 * A transaction with a link belongs to that contact. Without a link, the IBAN
 * decides, except on a shared IBAN (payment services such as Adyen or Mollie):
 * there the name must match as well.
 */

const nameKey = (value: string) => `NULLIF(LOWER(TRIM(${value})), '')`;

/** The name the bank gave a transaction, comparable between imports. */
const bankNameKey = (alias: string) =>
  `COALESCE(${nameKey(`${alias}.opposing_account_name`)}, ${nameKey(`${alias}.merchant_name`)})`;

/**
 * SQL for the contact of a transaction. Takes one parameter: the shared IBANs
 * of the profile as JSON, see `sharedIbansJson`.
 */
export const contactIdSql = (
  alias: string
) => `COALESCE(${alias}.address_book_id, (
  SELECT MIN(owner.id) FROM address_book owner
  WHERE owner.profile_id = ${alias}.profile_id
    AND owner.id IN (
      SELECT id FROM address_book WHERE iban = ${alias}.opposing_account_iban
      UNION
      SELECT contact_id FROM contact_ibans WHERE iban = ${alias}.opposing_account_iban
    )
    AND (
      ${alias}.opposing_account_iban NOT IN (SELECT value FROM json_each(?))
      OR ${nameKey('owner.name')} IN (${nameKey(`${alias}.opposing_account_name`)}, ${nameKey(`${alias}.merchant_name`)})
      OR ${nameKey('owner.original_name')} IN (${nameKey(`${alias}.opposing_account_name`)}, ${nameKey(`${alias}.merchant_name`)})
    )
))`;

/** Marked IBANs, plus those with several names in this profile. */
export function findSharedIbans(profileId: number): Set<string> {
  return new Set(
    query<{ iban: string }>(
      `SELECT iban FROM shared_ibans
       UNION
       SELECT iban FROM (
         SELECT t.opposing_account_iban AS iban FROM transactions t
         WHERE t.profile_id = ?
           AND t.opposing_account_iban IS NOT NULL AND t.opposing_account_iban != ''
           AND t.opposing_account_iban NOT IN (SELECT iban FROM accounts WHERE iban IS NOT NULL)
         GROUP BY t.opposing_account_iban
         HAVING COUNT(DISTINCT ${bankNameKey('t')}) > 1
       )`,
      [profileId]
    ).map(({ iban }) => iban)
  );
}

export const sharedIbansJson = (profileId: number) =>
  JSON.stringify([...findSharedIbans(profileId)]);

/** Totals per contact. Parameters: shared IBANs as JSON, profile ID. */
export const CONTACT_STATS_SQL = `
  SELECT contact_id,
         COUNT(*) AS transaction_count,
         SUM(MAX(amount, 0)) AS total_income,
         SUM(MAX(-amount, 0)) AS total_expenses,
         MAX(date) AS last_transaction_date
  FROM (
    SELECT t.amount, t.date, ${contactIdSql('t')} AS contact_id
    FROM transactions t WHERE t.profile_id = ?
  )
  WHERE contact_id IS NOT NULL
  GROUP BY contact_id`;

/** The counterparties with the highest totals, with each shop on its own. */
export function getTopAccounts(
  profileId: number,
  options: {
    type: string;
    startDate?: string;
    endDate?: string;
    limit: number;
  }
) {
  const { type, startDate, endDate, limit } = options;
  const shared = sharedIbansJson(profileId);
  const period = startDate && endDate ? [startDate, endDate] : [];
  const amount = { expense: 'AND t.amount < 0', income: 'AND t.amount > 0' }[
    type
  ];
  return query<{
    iban: string;
    name: string;
    description: string | null;
    addressbook_id: number | null;
    transaction_count: number;
    total_amount: number;
    net_amount: number;
    total_count: number;
  }>(
    `SELECT o.iban, COALESCE(ab.name, o.name) AS name, ab.description,
            ab.id AS addressbook_id,
            COUNT(*) AS transaction_count,
            SUM(ABS(o.amount)) AS total_amount,
            SUM(o.amount) AS net_amount,
            COUNT(*) OVER () AS total_count
     FROM (
       SELECT t.opposing_account_iban AS iban, t.opposing_account_name AS name, t.amount,
              ${contactIdSql('t')} AS contact_id,
              CASE WHEN t.opposing_account_iban IN (SELECT value FROM json_each(?))
                THEN ${bankNameKey('t')} END AS shop
       FROM transactions t
       WHERE t.profile_id = ? AND t.type != 'transfer'
         AND t.opposing_account_iban IS NOT NULL AND t.opposing_account_iban != ''
         ${amount ?? ''}
         ${period.length ? 'AND t.date >= ? AND t.date <= ?' : ''}
     ) o
     LEFT JOIN address_book ab ON ab.id = o.contact_id
     GROUP BY o.iban, ab.id, CASE WHEN ab.id IS NULL THEN o.shop END
     ORDER BY total_amount DESC
     LIMIT ?`,
    [shared, shared, profileId, ...period, limit]
  );
}

/** The transactions that belong to these contacts, linked or not. */
export function contactTransactionIds(
  profileId: number,
  contactIds: number[],
  iban?: string
): number[] {
  return query<{ id: number }>(
    `SELECT id FROM (
       SELECT t.id, ${contactIdSql('t')} AS contact_id
       FROM transactions t
       WHERE t.profile_id = ? ${iban ? 'AND t.opposing_account_iban = ?' : ''}
     ) WHERE contact_id IN (SELECT value FROM json_each(?))`,
    [
      sharedIbansJson(profileId),
      profileId,
      ...(iban ? [iban] : []),
      JSON.stringify(contactIds),
    ]
  ).map(({ id }) => id);
}

export function assignTransactions(
  transactionIds: number[],
  contactId: number,
  name: string
): void {
  run(
    `UPDATE transactions SET address_book_id = ?, merchant_name = ?
     WHERE id IN (SELECT value FROM json_each(?))`,
    [contactId, name, JSON.stringify(transactionIds)]
  );
}

/**
 * Link imported transactions. On a shared IBAN, a name that was linked before
 * goes to the same contact; unknown names stay open for the user. Names in the
 * transactions stay as they came from the bank.
 */
export function linkTransactions(
  profileId: number,
  transactionIds: number[]
): void {
  if (transactionIds.length === 0) return;
  const shared = sharedIbansJson(profileId);
  const ids = JSON.stringify(transactionIds);
  // SQLite takes contact_id from the row with the latest date.
  run(
    `UPDATE transactions AS t SET address_book_id = known.contact_id
     FROM (
       SELECT h.opposing_account_iban AS iban, ${bankNameKey('h')} AS name,
              h.address_book_id AS contact_id, MAX(h.date)
       FROM transactions h
       WHERE h.profile_id = ? AND h.address_book_id IS NOT NULL
         AND h.opposing_account_iban IN (SELECT value FROM json_each(?))
       GROUP BY 1, 2
     ) known
     WHERE t.id IN (SELECT value FROM json_each(?))
       AND t.profile_id = ? AND t.address_book_id IS NULL
       AND t.opposing_account_iban = known.iban AND ${bankNameKey('t')} = known.name`,
    [profileId, shared, ids, profileId]
  );
  run(
    `UPDATE transactions AS t SET address_book_id = ${contactIdSql('t')}
     WHERE t.id IN (SELECT value FROM json_each(?))
       AND t.profile_id = ? AND t.address_book_id IS NULL`,
    [shared, ids, profileId]
  );
}

const addIban = (contactId: number, iban: string, isPrimary = false) =>
  run(
    'INSERT OR IGNORE INTO contact_ibans (contact_id, iban, is_primary) VALUES (?, ?, ?)',
    [contactId, iban, isPrimary ? 1 : 0]
  );

const contactIbans = (contactId: number) =>
  query<{ iban: string }>(
    `SELECT iban FROM address_book WHERE id = ? AND iban != ''
     UNION SELECT iban FROM contact_ibans WHERE contact_id = ?`,
    [contactId, contactId]
  ).map(({ iban }) => iban);

/** Move the IBANs and own transactions of contacts to the primary contact. */
export function mergeContacts(
  profileId: number,
  primaryId: number,
  secondaryIds: number[],
  newName?: string
) {
  return db.transaction(() => {
    const primary = queryOne<{ iban: string; name: string }>(
      'SELECT iban, name FROM address_book WHERE id = ? AND profile_id = ?',
      [primaryId, profileId]
    );
    if (!primary) throw new Error('Primary contact not found');
    const others = [...new Set(secondaryIds)].filter((id) => id !== primaryId);
    const name = newName || primary.name;
    const transactionIds = contactTransactionIds(profileId, [
      primaryId,
      ...others,
    ]);

    if (primary.iban) addIban(primaryId, primary.iban, true);
    const ibans = new Set(others.flatMap(contactIbans));
    for (const iban of ibans) addIban(primaryId, iban);
    if (name !== primary.name)
      run('UPDATE address_book SET name = ? WHERE id = ?', [name, primaryId]);
    assignTransactions(transactionIds, primaryId, name);
    for (const id of others)
      run('DELETE FROM address_book WHERE id = ? AND profile_id = ?', [
        id,
        profileId,
      ]);
    return { mergedCount: others.length, ibansAdded: ibans.size };
  })();
}

/** Merge the contacts of one profile that have the same name. */
export function mergeDuplicateContacts(profileId: number) {
  return db.transaction(() => {
    const groups = query<{ name: string; count: number; ids: string }>(
      `SELECT LOWER(TRIM(name)) AS name, COUNT(*) AS count, json_group_array(id) AS ids
     FROM address_book WHERE profile_id = ?
     GROUP BY LOWER(TRIM(name)) HAVING COUNT(*) > 1`,
      [profileId]
    );
    let merged = 0;
    for (const group of groups) {
      const [primary, ...others] = (JSON.parse(group.ids) as number[]).sort(
        (a, b) => a - b
      );
      merged += mergeContacts(profileId, primary, others).mergedCount;
    }
    return {
      merged,
      groups: groups.map(({ name, count }) => ({ name, count })),
    };
  })();
}

/** Give IBANs of a contact, with its own transactions, to other contacts. */
export function splitContact(
  profileId: number,
  contactId: number,
  mappings: { iban: string; name: string }[]
) {
  return db.transaction(() => {
    const created: number[] = [];
    const merged: number[] = [];
    const keptOnOriginal: string[] = [];
    const warnings: string[] = [];
    const shared = findSharedIbans(profileId);

    for (const mapping of mappings) {
      const iban = mapping.iban.toUpperCase().trim();
      const name = mapping.name.trim();
      const ibans = contactIbans(contactId);
      if (!ibans.includes(iban)) {
        warnings.push(`${iban} does not belong to this contact`);
        continue;
      }

      const sameName = query<{ id: number; name: string }>(
        `SELECT id, name FROM address_book
         WHERE profile_id = ? AND LOWER(TRIM(name)) = LOWER(?) ORDER BY id`,
        [profileId, name]
      );
      if (sameName.some(({ id }) => id === contactId)) {
        keptOnOriginal.push(iban);
        continue;
      }
      // On a shared IBAN, another contact with it is a different shop.
      const target =
        sameName[0] ??
        (shared.has(iban)
          ? undefined
          : queryOne<{ id: number; name: string }>(
              `SELECT id, name FROM address_book
               WHERE profile_id = ? AND id != ?
                 AND (iban = ? OR id IN (SELECT contact_id FROM contact_ibans WHERE iban = ?))
               ORDER BY id`,
              [profileId, contactId, iban, iban]
            ));

      const transactionIds = contactTransactionIds(
        profileId,
        [contactId],
        iban
      );
      let targetId = target?.id;
      if (targetId === undefined) {
        // Remember the bank's name, to recognize this shop in later imports.
        const bankName = queryOne<{ name: string }>(
          `SELECT opposing_account_name AS name FROM transactions
           WHERE id IN (SELECT value FROM json_each(?))
             AND TRIM(COALESCE(opposing_account_name, '')) != ''
           GROUP BY opposing_account_name ORDER BY COUNT(*) DESC`,
          [JSON.stringify(transactionIds)]
        )?.name;
        const originalName = [bankName, name].find(
          (candidate) =>
            candidate &&
            !queryOne(
              'SELECT id FROM address_book WHERE iban = ? AND profile_id = ? AND original_name = ?',
              [iban, profileId, candidate]
            )
        );
        targetId = Number(
          run(
            'INSERT INTO address_book (iban, name, profile_id, original_name) VALUES (?, ?, ?, ?)',
            [iban, name, profileId, originalName ?? null]
          ).lastInsertRowid
        );
        created.push(targetId);
      } else merged.push(targetId);
      addIban(targetId, iban, target === undefined);
      assignTransactions(transactionIds, targetId, target?.name ?? name);

      run('DELETE FROM contact_ibans WHERE contact_id = ? AND iban = ?', [
        contactId,
        iban,
      ]);
      const next = ibans.find((other) => other !== iban);
      if (next) {
        run('UPDATE address_book SET iban = ? WHERE id = ? AND iban = ?', [
          next,
          contactId,
          iban,
        ]);
        addIban(contactId, next, true);
      } else {
        // Keep links to transactions without this IBAN on the new contact.
        run(
          'UPDATE transactions SET address_book_id = ? WHERE address_book_id = ?',
          [targetId, contactId]
        );
        run('DELETE FROM address_book WHERE id = ? AND profile_id = ?', [
          contactId,
          profileId,
        ]);
        break;
      }
    }
    return { created, merged, warnings, keptOnOriginal };
  })();
}
