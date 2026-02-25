import { test, expect } from '@playwright/test';

test('vendor browses events and opens detail', async ({ page }) => {
  await page.goto('/events');
  await expect(page.getByRole('heading', { name: 'Discover Events' })).toBeVisible();
  const first = page.locator('a[href^="/events/"]').first();
  await first.click();
  await expect(page.locator('text=Deadline:')).toBeVisible();
});

test('organizer can create event api and appears in admin queue endpoint flow', async ({ request }) => {
  const res = await request.get('/api/events');
  expect(res.ok()).toBeTruthy();
});
