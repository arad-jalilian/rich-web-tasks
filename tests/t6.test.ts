/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('t6 search page contains the word search', async () => {
  const response = await fetch('http://localhost:3000/t6/search');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch("Search");
  expect(html).toMatch("Potato")

});