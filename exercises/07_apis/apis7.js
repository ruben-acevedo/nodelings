// I AM NOT DONE
// Read first: docs/07-building-and-consuming-apis.md
// apis7.js
//
// Hono: a tiny, Web-standards-based framework that runs on Node.js, Deno, Bun and
// edge runtimes. Build `GET /hello/:name?lang=pt|en`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Hono } from 'hono';

const app = new Hono();

app.get('/hello/:name', (c) => {
  return c.text('Hello');
});

test('hello in two languages', async () => {
  let res = await app.request('/hello/Ada');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { message: 'Hello, Ada!' });

  res = await app.request('/hello/Ada?lang=pt');
  assert.deepEqual(await res.json(), { message: 'Olá, Ada!' });
});

test('unknown routes are 404', async () => {
  const res = await app.request('/bye');
  assert.equal(res.status, 404);
});
