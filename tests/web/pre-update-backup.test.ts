/**
 * Tests for pre-update backup helper
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { makeBackupFilename } from '@/lib/pre-update-backup';

// --- Unit tests for makeBackupFilename (pure, no Tauri deps) ---

const backup = {
  version: 3,
  exportedAt: '2026-12-01T00:00:00.000Z',
  tables: {},
};
const exportData = async () => backup;
const key = new Uint8Array(32).fill(7);

describe('pre-update-backup', () => {
  describe('makeBackupFilename', () => {
    it('should produce a .json filename with ISO-like timestamp', () => {
      const name = makeBackupFilename();
      expect(name).toMatch(/^pre-update-backup-\d{4}-\d{2}-\d{2}T.+\.json$/);
    });

    it('should not contain colons or dots in the timestamp part', () => {
      const name = makeBackupFilename();
      // Remove the known prefix and suffix to isolate the timestamp
      const ts = name.replace('pre-update-backup-', '').replace('.json', '');
      expect(ts).not.toContain(':');
      expect(ts).not.toContain('.');
    });

    it('should generate unique filenames on successive calls', () => {
      // Force different timestamps by advancing the clock
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2025-06-01T10:00:00.000Z'));
      const name1 = makeBackupFilename();
      vi.setSystemTime(new Date('2025-06-01T10:00:01.000Z'));
      const name2 = makeBackupFilename();
      vi.useRealTimers();
      expect(name1).not.toBe(name2);
    });

    it('should sort chronologically when sorted alphabetically', () => {
      vi.useFakeTimers();
      const names: string[] = [];
      for (let i = 0; i < 5; i++) {
        vi.setSystemTime(new Date(`2025-06-0${i + 1}T12:00:00.000Z`));
        names.push(makeBackupFilename());
      }
      vi.useRealTimers();

      const sorted = [...names].sort();
      expect(sorted).toEqual(names);
    });
  });

  // --- Integration-style tests with mocked Tauri FS APIs ---

  describe('createPreUpdateBackup', () => {
    const mockFs = {
      exists: vi.fn(),
      readFile: vi.fn(),
      mkdir: vi.fn(),
      writeFile: vi.fn(),
      readDir: vi.fn(),
      remove: vi.fn(),
    };
    const mockPath = {
      appLocalDataDir: vi.fn(),
      join: vi.fn(),
    };

    beforeEach(() => {
      vi.resetModules();
      vi.resetAllMocks();

      // Default happy-path mocks
      mockPath.appLocalDataDir.mockResolvedValue('/app');
      mockPath.join.mockImplementation((...args: string[]) =>
        Promise.resolve(args.join('/'))
      );
      mockFs.exists.mockResolvedValue(true);
      mockFs.readDir.mockResolvedValue([]);
      mockFs.mkdir.mockResolvedValue(undefined);
      mockFs.writeFile.mockResolvedValue(undefined);
      mockFs.remove.mockResolvedValue(undefined);

      // Mock the Tauri dynamic imports
      vi.doMock('@tauri-apps/plugin-fs', () => mockFs);
      vi.doMock('@tauri-apps/api/path', () => mockPath);
    });

    it('exports the live database encrypted and restores it', async () => {
      const { createPreUpdateBackup, restoreFromBackup } =
        await import('@/lib/pre-update-backup');

      const result = await createPreUpdateBackup(exportData, key);
      expect(result.success).toBe(true);
      const [path, bytes] = mockFs.writeFile.mock.calls[0];
      expect(path).toBe(result.path);
      expect(new TextDecoder().decode(bytes)).not.toContain('exportedAt');

      mockFs.readFile.mockResolvedValue(bytes);
      const importData = vi.fn().mockResolvedValue(undefined);
      expect(await restoreFromBackup('file.json', importData, key)).toEqual({
        success: true,
      });
      expect(importData).toHaveBeenCalledWith(backup);

      // Another key must not open it, and nothing may be imported.
      importData.mockClear();
      const wrongKey = new Uint8Array(32).fill(8);
      const failed = await restoreFromBackup('file.json', importData, wrongKey);
      expect(failed.success).toBe(false);
      expect(importData).not.toHaveBeenCalled();
    });

    it('fails when the data cannot be exported', async () => {
      const { createPreUpdateBackup } = await import('@/lib/pre-update-backup');
      const result = await createPreUpdateBackup(async () => {
        throw new Error('database locked');
      }, key);
      expect(result).toEqual({ success: false, error: 'database locked' });
      expect(mockFs.writeFile).not.toHaveBeenCalled();
    });

    it('should create backup directory if it does not exist', async () => {
      mockFs.exists.mockImplementation((p: string) =>
        Promise.resolve(!p.includes('pre-update-backups'))
      );

      const { createPreUpdateBackup } = await import('@/lib/pre-update-backup');

      await createPreUpdateBackup(exportData, null);
      expect(mockFs.mkdir).toHaveBeenCalledWith(
        expect.stringContaining('pre-update-backups'),
        { recursive: true }
      );
    });

    it('should return failure on writeFile error', async () => {
      mockFs.writeFile.mockRejectedValue(new Error('disk full'));

      const { createPreUpdateBackup } = await import('@/lib/pre-update-backup');

      const result = await createPreUpdateBackup(exportData, null);
      expect(result.success).toBe(false);
      expect(result.error).toBe('disk full');
    });

    describe('retention (pruning)', () => {
      it('should delete oldest backups when more than 3 exist', async () => {
        // readDir returns BOTH pre-existing backups AND the newly written one
        mockFs.readDir.mockResolvedValue([
          { name: 'pre-update-backup-2025-01-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-02-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-03-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-04-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-05-01T00-00-00-000Z.json' },
        ]);

        const { createPreUpdateBackup } =
          await import('@/lib/pre-update-backup');

        await createPreUpdateBackup(exportData, null);
        // 5 backup files exist, keep 3 → delete 2 oldest
        expect(mockFs.remove).toHaveBeenCalledTimes(2);
        expect(mockFs.remove).toHaveBeenCalledWith(
          expect.stringContaining(
            'pre-update-backup-2025-01-01T00-00-00-000Z.json'
          )
        );
        expect(mockFs.remove).toHaveBeenCalledWith(
          expect.stringContaining(
            'pre-update-backup-2025-02-01T00-00-00-000Z.json'
          )
        );
      });

      it('should not delete anything when 3 or fewer backups exist', async () => {
        // readDir sees 2 pre-existing + 1 just written = 3 total (at limit)
        mockFs.readDir.mockResolvedValue([
          { name: 'pre-update-backup-2025-01-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-02-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-03-01T00-00-00-000Z.json' },
        ]);

        const { createPreUpdateBackup } =
          await import('@/lib/pre-update-backup');

        await createPreUpdateBackup(exportData, null);
        expect(mockFs.remove).not.toHaveBeenCalled();
      });

      it('should ignore non-backup files when pruning', async () => {
        // readDir sees 4 pre-existing backup files + 1 new + junk files
        mockFs.readDir.mockResolvedValue([
          { name: 'pre-update-backup-2025-01-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-02-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-03-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-04-01T00-00-00-000Z.json' },
          { name: 'pre-update-backup-2025-05-01T00-00-00-000Z.json' },
          { name: 'some-other-file.txt' },
          { name: '.DS_Store' },
        ]);

        const { createPreUpdateBackup } =
          await import('@/lib/pre-update-backup');

        await createPreUpdateBackup(exportData, null);
        // 5 backup files (non-backup files ignored) → keep 3 → delete 2
        expect(mockFs.remove).toHaveBeenCalledTimes(2);
      });

      it('should not fail backup if pruning fails', async () => {
        mockFs.readDir.mockRejectedValue(new Error('readDir failed'));

        const { createPreUpdateBackup } =
          await import('@/lib/pre-update-backup');

        // Backup should still succeed even if pruning throws
        const result = await createPreUpdateBackup(exportData, null);
        expect(result.success).toBe(true);
      });
    });
  });
});
