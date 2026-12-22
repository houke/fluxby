import { expect, test } from '@playwright/test';
import { dismissOnboardingTour, setupApp, unlockTestApp } from './fixtures';

test('locks on request and after inactivity, and keeps the data', async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.clock.install();
  await setupApp(page);
  await dismissOnboardingTour(page, { waitForWelcome: true });

  const unlock = page.getByRole('button', { name: 'Unlock', exact: true });
  const dashboard = page.getByRole('link', { name: 'Dashboard', exact: true });
  await page.goto('/app/settings?section=security');
  await expect(unlock).toBeVisible({ timeout: 30000 });
  await unlockTestApp(page);

  // The choice is stored and survives the reload that locking performs.
  const timeout = page.getByRole('combobox', { name: 'Auto-lock after' });
  await expect(timeout).toHaveText('15 minutes');
  await timeout.click();
  await page.getByRole('option', { name: '5 minutes', exact: true }).click();
  await expect(
    page.getByText('Auto-lock saved', { exact: true })
  ).toBeVisible();

  await page.getByRole('button', { name: 'Lock now', exact: true }).click();
  await expect(unlock).toBeVisible({ timeout: 30000 });
  await expect(dashboard).not.toBeVisible();
  await unlockTestApp(page);
  await expect(timeout).toHaveText('5 minutes');

  // Jump past the limit, as when a laptop wakes up from sleep.
  await page.clock.fastForward('06:00');
  await expect(unlock).toBeVisible({ timeout: 30000 });
  await expect(dashboard).not.toBeVisible();
  await unlockTestApp(page);

  await page.goto('/app/transactions');
  await expect(unlock).toBeVisible({ timeout: 30000 });
  await unlockTestApp(page);
  await expect(
    page.locator('[data-onboarding="transaction-row"]').first()
  ).toBeVisible({ timeout: 30000 });
});
