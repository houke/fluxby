/** @vitest-environment jsdom */
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { en } from '@/lib/i18n/en';

const mocks = vi.hoisted(() => {
  // AppSettings checks for the desktop app when its module loads.
  (globalThis as { __TAURI__?: unknown }).__TAURI__ = {};
  return {
    backup: vi.fn(),
    confirm: vi.fn(),
    install: vi.fn(),
    toast: { success: vi.fn(), error: vi.fn() },
  };
});
vi.mock('@/lib/pre-update-backup', () => ({
  createPreUpdateBackup: mocks.backup,
}));
vi.mock('@tauri-apps/plugin-updater', () => ({
  check: async () => ({
    version: '2.0.0',
    currentVersion: '1.0.0',
    downloadAndInstall: mocks.install,
  }),
}));
vi.mock('@tauri-apps/plugin-process', () => ({ relaunch: vi.fn() }));
vi.mock('@/contexts/LanguageContext', () => ({
  useLanguage: () => ({ t: en, language: 'en', languages: [] }),
}));
vi.mock('@/contexts/EncryptionContext', () => ({
  useEncryption: () => ({ encryptionKey: null }),
}));
vi.mock('@/contexts/ConfirmContext', () => ({
  useConfirm: () => mocks.confirm,
}));
vi.mock('@/contexts/ToastContext', () => ({ useToast: () => mocks.toast }));
vi.mock('@/lib/api', () => ({
  api: { getUser: async () => ({ id: 'user', name: 'User' }) },
}));
vi.mock('@fluxby/database', () => ({
  isSettingsCacheInitialized: () => false,
  getStoredDbVersion: () => 23,
  getLatestMigrationVersion: () => 23,
}));

import { AppSettings } from '@/components/settings/AppSettings';

async function installUpdate() {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AppSettings section='about' />
    </QueryClientProvider>
  );
  fireEvent.click(
    await screen.findByRole(
      'button',
      { name: en.updater.installUpdate },
      { timeout: 5000 }
    )
  );
}

describe('desktop update backup', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.install.mockResolvedValue(undefined);
  });
  afterEach(cleanup);

  it('backs up before installing', async () => {
    const order: string[] = [];
    mocks.backup.mockImplementation(async () => {
      order.push('backup');
      return { success: true };
    });
    mocks.install.mockImplementation(async () => void order.push('install'));
    await installUpdate();
    await vi.waitFor(() => expect(order).toEqual(['backup', 'install']));
  });

  it('installs without a backup only after confirmation', async () => {
    mocks.backup.mockResolvedValue({ success: false, error: 'disk full' });
    await installUpdate();
    expect(await screen.findByText(en.updater.backupFailed)).toBeTruthy();
    expect(screen.getByText('disk full')).toBeTruthy();
    expect(mocks.install).not.toHaveBeenCalled();

    mocks.confirm.mockResolvedValueOnce(false);
    fireEvent.click(
      screen.getByRole('button', { name: en.updater.installAnyway })
    );
    await vi.waitFor(() => expect(mocks.confirm).toHaveBeenCalledTimes(1));
    expect(mocks.install).not.toHaveBeenCalled();

    mocks.confirm.mockResolvedValueOnce(true);
    fireEvent.click(
      screen.getByRole('button', { name: en.updater.installAnyway })
    );
    await vi.waitFor(() => expect(mocks.install).toHaveBeenCalledTimes(1));
  });
});
