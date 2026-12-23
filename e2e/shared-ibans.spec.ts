import type { Page } from '@playwright/test';
import { dismissOnboardingTour, expect, setupApp, test } from './fixtures';

const IBAN = 'NL02ADYB0000012345';

async function importNames(page: Page, file: string, names: string[]) {
  await page.getByRole('link', { name: /^import/i }).click();
  await page.locator('input[type="file"]').setInputFiles({
    name: file,
    mimeType: 'text/csv',
    buffer: Buffer.from(
      [
        'Datum;Bedrag;Omschrijving;Rekening;Tegenrekening',
        ...names.map(
          (name, index) =>
            `${file.slice(0, 8)}0${index + 1};-${index + 1},25;${name};NL91ABNA0417164300;${IBAN}`
        ),
      ].join('\n')
    ),
  });
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Start import' }).click();
  await expect(dialog).toContainText(`${names.length} transactions imported`, {
    timeout: 30000,
  });
  await dialog.getByRole('button', { name: 'Close' }).first().click();
  await expect(dialog).not.toBeVisible();
}

test('a shared IBAN keeps its merchants apart, also after a new import', async ({
  page,
}) => {
  test.setTimeout(120000);
  await setupApp(page);
  await dismissOnboardingTour(page);
  await importNames(page, '2026-01-first.csv', [
    'Corner Cinema',
    'Riverside Zoo',
    'Jansen Fietsen',
    'Jansen Fietsen BV',
  ]);

  await page.locator('a[href="/app/addressbook"]').first().click();
  const card = page.locator('[data-onboarding="shared-ibans-card"]');
  await card.getByRole('button', { name: 'Shared IBANs', exact: true }).click();
  const row = card.locator('div.rounded-lg.border', { hasText: IBAN });
  await expect(row).toContainText('Corner Cinema');
  await row.getByRole('button', { name: 'Edit', exact: true }).click();

  // Only the look-alike names are offered together.
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Merge' })).toHaveCount(1);
  await expect(dialog).toContainText(
    'Possibly the same (2 variants, 2 transactions)'
  );
  await dialog.getByRole('button', { name: 'Merge' }).click();
  await expect(dialog.getByRole('button', { name: 'Merge' })).toHaveCount(0);
  const cinema = dialog.locator('div.rounded-lg.border', {
    hasText: 'Corner Cinema',
  });
  await cinema.getByRole('textbox').fill('Movies');
  await cinema.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(cinema).toHaveCount(0);
  await expect(dialog).toContainText('Riverside Zoo');
  await dialog.getByRole('button', { name: 'Cancel' }).click();

  await importNames(page, '2026-02-second.csv', [
    'Corner Cinema',
    'Riverside Zoo',
    'City Museum',
  ]);
  await page.locator('a[href="/app/addressbook"]').first().click();
  await card.getByRole('button', { name: 'Shared IBANs', exact: true }).click();
  await expect(row).toContainText('City Museum');
  await expect(row).toContainText('Riverside Zoo (2)');
  await expect(row).not.toContainText('Corner Cinema');
  await page.getByPlaceholder(/search/i).fill('Movies');
  await expect(page.getByText('Movies', { exact: true })).toBeVisible();
  await expect(page.getByText(/2 transactions/).first()).toBeVisible();
});

test('a transaction on a shared IBAN offers every merchant separately', async ({
  page,
}) => {
  await setupApp(page);
  await dismissOnboardingTour(page);
  await page.locator('a[href="/app/transactions"]').first().click();
  // Blue marks a counterparty without a contact.
  await page
    .locator('[data-onboarding="transaction-add-addressbook"].bg-blue-100')
    .first()
    .click();
  await page.getByRole('button', { name: 'Add to address book' }).click();
  const dialog = page.getByRole('dialog');
  const add = dialog.getByRole('button', { name: 'Add', exact: true });
  await expect(add.nth(1)).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Merge' })).toHaveCount(0);
  const before = await add.count();
  await add.first().click();
  await expect(add).toHaveCount(before - 1);
});
