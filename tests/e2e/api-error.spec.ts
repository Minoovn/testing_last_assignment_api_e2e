import { test, expect } from '@playwright/test';

test('shows error when dog API request fails', async ({ page }) => {
  await page.route('**/api/dogs/random', async route => {
    await route.abort();
  });

  await page.goto('http://localhost:5173');

  const errorElement = page.getByText(/error/i);

  await expect(errorElement).toBeVisible();
});