import { test, expect } from '@playwright/test';

test('api should return random dog image', async ({ request }) => {
  const response = await request.get('http://localhost:5000/api/dogs/random');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.success).toBe(true);
  expect(body.data).toBeDefined();
  expect(body.data.imageUrl).toBeDefined();
  expect(typeof body.data.imageUrl).toBe('string');
});