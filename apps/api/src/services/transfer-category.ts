import { queryOne } from '../db/index.js';

/** The category for transfers between own accounts; every profile has its own. */
export function getTransferCategoryId(profileId: number): number | null {
  const category = queryOne<{ id: number }>(
    `SELECT id FROM categories
     WHERE profile_id = ? AND name IN ('Overboekingen', 'Internal transfers')
     ORDER BY id
     LIMIT 1`,
    [profileId]
  );
  return category?.id ?? null;
}
