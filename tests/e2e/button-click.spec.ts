
import { test, expect } from '@playwright/test';

test('dog image loads when button is clicked', async ({ page }) => {

  await page.goto('http://localhost:5173');


   await page.waitForResponse('**/api/dogs/random');

   await page.getByRole('button').click();

   await page.waitForResponse('**/api/dogs/random');

  const image = page.locator('img');

  const src = await image.getAttribute('src');

  expect(src).toBeTruthy();
  expect(src?.startsWith('https://')).toBeTruthy();

});