/**
 * Pre-Update Backup Helper
 *
 * Exports all financial data before applying a Tauri desktop app update. Keeps only the latest N backups.
 */

import {
  decryptBackup,
  encryptBackup,
  isEncryptedBackup,
  type PlainBackup,
} from './backup-crypto';

const BACKUP_DIR_NAME = 'pre-update-backups';
const BACKUP_EXTENSION = '.json';
const MAX_BACKUPS = 3;

export interface PreUpdateBackupResult {
  success: boolean;
  path?: string;
  error?: string;
}

/**
 * Generate a safe backup filename with ISO timestamp.
 * Replaces colons with dashes for filesystem compatibility.
 */
export function makeBackupFilename(): string {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  return `pre-update-backup-${ts}${BACKUP_EXTENSION}`;
}

/** The unlocked database key protects the file, so restoring needs no prompt. */
function backupPassword(encryptionKey: Uint8Array): string {
  return Array.from(encryptionKey, (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

/**
 * Create a pre-update backup in AppLocalData/fluxby/pre-update-backups.
 *
 * The desktop database lives in the webview's IndexedDB, not in a file that
 * can be copied, so this uses the same export as a manual backup. After
 * writing, only the latest MAX_BACKUPS remain.
 *
 * This function is intended to be called only in a Tauri environment.
 */
export async function createPreUpdateBackup(
  exportData: () => Promise<unknown>,
  encryptionKey: Uint8Array | null
): Promise<PreUpdateBackupResult> {
  try {
    const fsModule = await import('@tauri-apps/plugin-fs');
    const pathModule = await import('@tauri-apps/api/path');

    const data = (await exportData()) as PlainBackup;
    const content = encryptionKey
      ? await encryptBackup(data, backupPassword(encryptionKey))
      : data;

    // Ensure backup directory exists
    const appDir = await pathModule.appLocalDataDir();
    const backupDir = await pathModule.join(appDir, 'fluxby', BACKUP_DIR_NAME);
    const dirExists = await fsModule.exists(backupDir);
    if (!dirExists) {
      await fsModule.mkdir(backupDir, { recursive: true });
    }

    // Write backup
    const backupPath = await pathModule.join(backupDir, makeBackupFilename());
    await fsModule.writeFile(
      backupPath,
      new TextEncoder().encode(JSON.stringify(content))
    );

    // Prune old backups
    await pruneOldBackups(fsModule, pathModule, backupDir);

    return { success: true, path: backupPath };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Pre-update backup failed:', message);
    return { success: false, error: message };
  }
}

export interface BackupEntry {
  filename: string;
  timestamp: Date;
}

/**
 * List available pre-update backups, newest first.
 */
export async function listPreUpdateBackups(): Promise<BackupEntry[]> {
  try {
    const fsModule = await import('@tauri-apps/plugin-fs');
    const pathModule = await import('@tauri-apps/api/path');

    const appDir = await pathModule.appLocalDataDir();
    const backupDir = await pathModule.join(appDir, 'fluxby', BACKUP_DIR_NAME);

    const dirExists = await fsModule.exists(backupDir);
    if (!dirExists) return [];

    const entries = await fsModule.readDir(backupDir);
    return entries
      .filter(
        (e): e is typeof e & { name: string } =>
          typeof e.name === 'string' &&
          e.name.startsWith('pre-update-backup-') &&
          e.name.endsWith(BACKUP_EXTENSION)
      )
      .map((e) => {
        // filename: pre-update-backup-2026-07-20T21-57-53-679Z.json
        const raw = e.name
          .replace('pre-update-backup-', '')
          .replace(BACKUP_EXTENSION, '')
          // restore colons that were replaced with dashes in ISO positions
          .replace(
            /(\d{4}-\d{2}-\d{2}T\d{2})-(\d{2})-(\d{2})-(\d{3}Z)/,
            '$1:$2:$3.$4'
          );
        return { filename: e.name, timestamp: new Date(raw) };
      })
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()); // newest first
  } catch {
    return [];
  }
}

/**
 * Restore a pre-update backup through the validated, atomic import.
 * The caller must relaunch the app after this returns success.
 */
export async function restoreFromBackup(
  filename: string,
  importData: (data: unknown) => Promise<unknown>,
  encryptionKey: Uint8Array | null
): Promise<{ success: boolean; error?: string }> {
  try {
    const fsModule = await import('@tauri-apps/plugin-fs');
    const pathModule = await import('@tauri-apps/api/path');

    const appDir = await pathModule.appLocalDataDir();
    const backupPath = await pathModule.join(
      appDir,
      'fluxby',
      BACKUP_DIR_NAME,
      filename
    );

    const backupExists = await fsModule.exists(backupPath);
    if (!backupExists) {
      return { success: false, error: 'Backup file not found' };
    }

    const content: unknown = JSON.parse(
      new TextDecoder().decode(await fsModule.readFile(backupPath))
    );
    await importData(
      encryptionKey && isEncryptedBackup(content)
        ? await decryptBackup(content, backupPassword(encryptionKey))
        : content
    );

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { success: false, error: message };
  }
}

/**
 * Remove oldest backups so that at most MAX_BACKUPS remain.
 * Files are sorted alphabetically (which matches chronological order
 * because the filename includes an ISO timestamp).
 */
async function pruneOldBackups(
  fs: typeof import('@tauri-apps/plugin-fs'),
  path: typeof import('@tauri-apps/api/path'),
  backupDir: string
): Promise<void> {
  try {
    const entries = await fs.readDir(backupDir);
    const backupFiles = entries
      .filter(
        (e): e is typeof e & { name: string } =>
          typeof e.name === 'string' &&
          e.name.startsWith('pre-update-backup-') &&
          e.name.endsWith(BACKUP_EXTENSION)
      )
      .map((e) => e.name)
      .sort(); // alphabetical = chronological for ISO timestamps

    if (backupFiles.length <= MAX_BACKUPS) return;

    const toDelete = backupFiles.slice(0, backupFiles.length - MAX_BACKUPS);
    for (const name of toDelete) {
      const filePath = await path.join(backupDir, name);
      await fs.remove(filePath);
    }
  } catch (err) {
    // Pruning is best-effort; don't fail the whole backup
    console.warn('Failed to prune old pre-update backups:', err);
  }
}
