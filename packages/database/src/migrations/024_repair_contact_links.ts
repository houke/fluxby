import type { Migration, MigrationContext } from './index.js';

// Repairs what earlier versions did to contacts on shared IBANs.
export const migration024: Migration = {
  version: 24,
  name: 'repair_contact_links',
  up: async (db: MigrationContext) => {
    const now = Date.now();

    // Imports linked every merchant on a shared IBAN to the first contact with
    // that IBAN. Those rows were never touched after the import. Keep the ones
    // that match by name or whose name the user linked to this contact.
    await db.runAsync(
      `UPDATE transactions SET address_book_id = NULL, updated_at = ?
       WHERE id IN (
         SELECT t.id FROM transactions t
         JOIN shared_ibans s ON s.iban = t.opposing_account_iban AND s.is_deleted = 0
         JOIN address_book ab ON ab.id = t.address_book_id AND ab.is_deleted = 0
         WHERE t.is_deleted = 0 AND t.updated_at = t.created_at
           AND TRIM(COALESCE(t.opposing_account_name, '')) != ''
           AND LOWER(TRIM(t.opposing_account_name)) NOT IN
             (LOWER(TRIM(ab.name)), LOWER(TRIM(COALESCE(ab.original_name, ab.name))))
           AND LOWER(TRIM(COALESCE(t.merchant_name, ''))) NOT IN
             (LOWER(TRIM(ab.name)), LOWER(TRIM(COALESCE(ab.original_name, ab.name))))
           AND NOT EXISTS (
             SELECT 1 FROM transactions chosen
             WHERE chosen.opposing_account_iban = t.opposing_account_iban
               AND chosen.address_book_id = t.address_book_id
               AND LOWER(TRIM(chosen.opposing_account_name)) = LOWER(TRIM(t.opposing_account_name))
               AND chosen.is_deleted = 0 AND chosen.updated_at != chosen.created_at
           )
       )`,
      [now]
    );

    // An import deleted a contact when the bank's name differed from it, for
    // example after the user renamed it. That import marked the IBAN as shared
    // with the same timestamp. Bring the contact back, unless it was replaced.
    await db.runAsync(
      `UPDATE address_book SET is_deleted = 0, updated_at = ?
       WHERE is_deleted = 1
         AND EXISTS (
           SELECT 1 FROM shared_ibans s
           WHERE s.iban = address_book.iban AND s.created_at = address_book.updated_at
         )
         AND NOT EXISTS (
           SELECT 1 FROM address_book other
           WHERE other.profile_id = address_book.profile_id AND other.is_deleted = 0
             AND (other.iban = address_book.iban
               OR LOWER(TRIM(other.name)) = LOWER(TRIM(address_book.name)))
         )`,
      [now]
    );

    // Transactions of deleted contacts were hidden from the open names.
    await db.runAsync(
      `UPDATE transactions SET address_book_id = NULL, updated_at = ?
       WHERE address_book_id IS NOT NULL
         AND address_book_id NOT IN (SELECT id FROM address_book WHERE is_deleted = 0)`,
      [now]
    );

    // Demo data was never linked, so its contacts showed no transactions. Link
    // IBANs that have one name and exactly one contact.
    await db.runAsync(
      `WITH contact(profile_id, iban, id) AS (
         SELECT profile_id, iban, id FROM address_book WHERE is_deleted = 0
         UNION
         SELECT ab.profile_id, ci.iban, ab.id FROM contact_ibans ci
         JOIN address_book ab ON ab.id = ci.contact_id
         WHERE ab.is_deleted = 0 AND ci.is_deleted = 0
       ), single_contact AS (
         SELECT profile_id, iban, MIN(id) AS id FROM contact
         WHERE iban NOT IN (SELECT iban FROM shared_ibans WHERE is_deleted = 0)
         GROUP BY profile_id, iban HAVING COUNT(*) = 1
       ), single_name AS (
         SELECT profile_id, opposing_account_iban AS iban FROM transactions
         WHERE is_deleted = 0 AND opposing_account_iban IS NOT NULL
         GROUP BY profile_id, opposing_account_iban
         HAVING COUNT(DISTINCT LOWER(TRIM(COALESCE(opposing_account_name, merchant_name, '')))) = 1
       )
       UPDATE transactions SET updated_at = ?, address_book_id = (
         SELECT id FROM single_contact c
         WHERE c.profile_id = transactions.profile_id AND c.iban = transactions.opposing_account_iban
       )
       WHERE address_book_id IS NULL AND is_deleted = 0
         AND (profile_id, opposing_account_iban) IN (
           SELECT profile_id, iban FROM single_contact
           INTERSECT SELECT profile_id, iban FROM single_name
         )`,
      [now]
    );
  },
  // The earlier links were wrong, so there is nothing to restore.
  down: async () => undefined,
};
