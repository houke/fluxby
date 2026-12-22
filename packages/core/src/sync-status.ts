/** Sync status shown in the app. */

export type SyncStatusState =
  'idle' | 'syncing' | 'offline' | 'error' | 'connecting';

export interface SyncStatus {
  state: SyncStatusState;
  lastSyncedAt: number | null;
  lastError: string | null;
  pendingChanges: number;
  connectedPeers: number;
  isSyncing: boolean;
}

/** Result of a force sync operation */
export interface ForceSyncResult {
  /** Whether sync completed successfully */
  success: boolean;
  /** Number of changes pushed to peers */
  changesPushed: number;
  /** Number of changes received from peers */
  changesReceived: number;
  /** Error message if sync failed */
  error?: string;
}

/**
 * Format a timestamp as relative time (e.g., "Just now", "5 min ago")
 */
export function formatRelativeTime(
  timestamp: number | null,
  locale: 'en' | 'nl' = 'en'
): string {
  if (timestamp === null) {
    return locale === 'nl' ? 'Nooit' : 'Never';
  }

  const now = Date.now();
  const diff = now - timestamp;

  // Less than 1 minute
  if (diff < 60 * 1000) {
    return locale === 'nl' ? 'Zojuist' : 'Just now';
  }

  // Less than 1 hour
  if (diff < 60 * 60 * 1000) {
    const minutes = Math.floor(diff / (60 * 1000));
    return locale === 'nl' ? `${minutes} min geleden` : `${minutes} min ago`;
  }

  // Less than 24 hours
  if (diff < 24 * 60 * 60 * 1000) {
    const hours = Math.floor(diff / (60 * 60 * 1000));
    return locale === 'nl'
      ? `${hours} uur geleden`
      : `${hours} hour${hours > 1 ? 's' : ''} ago`;
  }

  // Less than 7 days
  if (diff < 7 * 24 * 60 * 60 * 1000) {
    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    return locale === 'nl'
      ? `${days} dag${days > 1 ? 'en' : ''} geleden`
      : `${days} day${days > 1 ? 's' : ''} ago`;
  }

  // Older - show date
  return new Date(timestamp).toLocaleDateString(
    locale === 'nl' ? 'nl-NL' : 'en-US',
    {
      month: 'short',
      day: 'numeric',
    }
  );
}
