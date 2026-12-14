// apis5.js
//
// Express middleware.
//   1. `requestId`: set header `x-request-id` on every response (use crypto.randomUUID()).
//   2. `requireApiKey`: reject requests without header `x-api-key: secret` -> 401 { error: 'unauthorized' }.
//   3. error handler: any thrown error -> 500 { error: <message> }.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { randomUUID } from 'node:crypto';

function requestId(req, res, next) {
  res.set('x-request-id', randomUUID());
  next();
}

function requireApiKey(req, res, next) {
  if (req.get('x-api-key') !== 'secret') return res.status(401).json({ error: 'unauthorized' });
  next();
}

const app = express();
app.use(requestId);
app.get('/public', (req, res) => res.json({ ok: true }));
app.get('/private', requireApiKey, (req, res) => res.json({ secret: 42 }));
app.get('/broken', async () => {
  throw new Error('kaboom');
});
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));

test('middleware', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://localhost:${server.address().port}`;

  let res = await fetch(`${url}/public`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('x-request-id'), /^[0-9a-f-]{36}$/);

  res = await fetch(`${url}/private`);
  assert.equal(res.status, 401);
  assert.deepEqual(await res.json(), { error: 'unauthorized' });

  res = await fetch(`${url}/private`, { headers: { 'x-api-key': 'secret' } });
  assert.deepEqual(await res.json(), { secret: 42 });

  res = await fetch(`${url}/broken`);
  assert.equal(res.status, 500);
  assert.deepEqual(await res.json(), { error: 'kaboom' });
});
