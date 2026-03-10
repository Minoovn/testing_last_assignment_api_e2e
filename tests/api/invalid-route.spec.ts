import { test, expect } from '@playwright/test';

test('invalid route should return 404 error', async ({ request }) => {

  const response = await request.get('http://localhost:5000/api/dogs/invalid');

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body.error).toBeDefined();

  expect(body.error).toBe('Route not found');

});