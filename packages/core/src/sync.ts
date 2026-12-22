/**
 * Row and change shapes exchanged by peer-to-peer sync.
 * Last-Write-Wins resolution lives in apps/web/src/lib/data-sync.ts.
 */

export interface SyncableRow {
  id: string;
  updated_at: number;
  is_deleted: boolean;
  device_id: string;
}

export interface SyncChange<T extends SyncableRow = SyncableRow> {
  table: string;
  row: T;
}
