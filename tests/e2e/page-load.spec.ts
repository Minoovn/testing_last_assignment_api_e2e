import { test, expect } from '@playwright/test';

test('dog image loads when page is opened', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.waitForResponse('**/api/dogs/random');

  const image = page.locator('img');

  const src = await image.getAttribute('src');

  expect(src).toBeTruthy();
  expect(src?.startsWith('https://')).toBeTruthy();

});