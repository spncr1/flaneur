import { test, expect } from '@playwright/test';

test('discovery filters and venue details work', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What’s on in Stockholm today?' })).toBeVisible();
  await page.getByRole('button', { name: 'Museum' }).click();
  await expect(page.getByRole('link', { name: 'Vasa Museum', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Fabrique', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Any' }).click();
  await page.getByRole('link', { name: 'Fabrique', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Fabrique' })).toBeVisible();
  await expect(page.getByText('Sarah M.')).toBeVisible();
});

test('venue addition persists in the itinerary', async ({ page }) => {
  await page.goto('/venues/fabrique');
  await page.getByRole('button', { name: 'Add to itinerary' }).click();
  await page.getByRole('button', { name: '8 March' }).click();
  await page.goto('/itineraries/asia-2026');
  await page.getByRole('button', { name: '8 March' }).click();
  await expect(page.getByRole('link', { name: 'Fabrique', exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: '8 March' }).click();
  await expect(page.getByRole('link', { name: 'Fabrique', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Remove Fabrique from 8 March' }).click();
  await expect(page.getByText('No venues added for this date yet.')).toBeVisible();
});

test('search filters and journal navigation work', async ({ page }) => {
  await page.goto('/search');
  await expect(page.getByRole('link', { name: 'Twang', exact: true })).toBeVisible();
  await page.getByRole('textbox', { name: 'Search venues in Stockholm' }).fill('Pub Anchor');
  await expect(page.getByRole('link', { name: 'Pub Anchor', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Twang', exact: true })).toHaveCount(0);
  await page.goto('/projects');
  await page.getByRole('link', { name: /Euro Summer 2025 Journal/ }).click();
  await expect(page.getByRole('heading', { name: 'Euro Summer 2025 Journal' })).toBeVisible();
  await expect(page.locator('.journal-entry')).toHaveCount(4);
});

test('pages fit the viewport', async ({ page }) => {
  for (const route of ['/', '/search', '/venues/fabrique', '/projects', '/journals/euro-summer-2025', '/itineraries/asia-2026']) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, `${route} has horizontal overflow`).toBe(false);
  }
});
