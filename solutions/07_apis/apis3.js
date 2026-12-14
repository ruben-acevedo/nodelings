// apis3.js
//
// Consuming APIs with the built-in `fetch` (libraries like axios, ky and got
// offer the same with extra sugar). Write a small API client.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

async function getUser(baseUrl, id) {
  const res = await fetch(`${baseUrl}/users/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function createUser(baseUrl, user) {
  const res = await fetch(`${baseUrl}/users`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(user),
  });
  return res.json();
}

async function getSlow(baseUrl, ms) {
  const res = await fetch(`${baseUrl}/slow`, { signal: AbortSignal.timeout(ms) });
  return res.text();
}

// A fake API server for the tests.
const server = http.createServer(async (req, res) => {
  if (req.url === '/slow') return setTimeout(() => res.end('finally'), 500);
  if (req.method === 'GET' && req.url === '/users/1') return res.end(JSON.stringify({ id: 1, name: 'Ada' }));
  if (req.method === 'POST' && req.url === '/users' && req.headers['content-type'] === 'application/json') {
    let body = '';
    for await (const c of req) body += c;
    return res.end(JSON.stringify({ id: 2, ...JSON.parse(body) }));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'not found' }));
});

test('API client', async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const url = `http://localhost:${server.address().port}`;

  assert.deepEqual(await getUser(url, 1), { id: 1, name: 'Ada' });
  await assert.rejects(getUser(url, 99), { message: 'HTTP 404' });
  assert.deepEqual(await createUser(url, { name: 'Grace' }), { id: 2, name: 'Grace' });
  await assert.rejects(getSlow(url, 50), { name: 'TimeoutError' });
  server.closeAllConnections();
});
