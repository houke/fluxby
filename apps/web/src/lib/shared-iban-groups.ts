import { findSimilarNameGroups } from './utils';

export interface MerchantGroup {
  id: string;
  entries: Array<{ name: string; transactionCount: number }>;
  editedName: string;
  /** Show every name on its own, with its own name field and buttons. */
  isSplit: boolean;
}

/**
 * Prepare the names on a shared IBAN for the address book. Only names that
 * look alike are offered together; all other names stay separate, so
 * unrelated merchants can never be merged with one click.
 */
export function groupMerchants(
  merchants: Array<{ name: string; transactionCount: number }>,
  cleanupRules?: { pattern: string }[]
): MerchantGroup[] {
  const similar = findSimilarNameGroups(
    merchants.map(({ name }) => name),
    0.6,
    cleanupRules
  );
  const grouped = new Set(similar.flat());
  const toGroup = (indices: number[], isSplit: boolean): MerchantGroup => {
    const entries = indices.map((index) => ({
      name: merchants[index].name,
      transactionCount: merchants[index].transactionCount,
    }));
    const mostUsed = entries.reduce((a, b) =>
      b.transactionCount > a.transactionCount ? b : a
    );
    return {
      id: crypto.randomUUID(),
      entries,
      editedName: mostUsed.name,
      isSplit,
    };
  };
  return [
    ...similar.map((indices) => toGroup(indices, false)),
    ...merchants.flatMap((_, index) =>
      grouped.has(index) ? [] : [toGroup([index], true)]
    ),
  ];
}
