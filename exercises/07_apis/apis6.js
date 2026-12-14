// I AM NOT DONE
// Read first: docs/07-building-and-consuming-apis.md
// apis6.js
//
// Fastify: a fast framework with built-in schema validation. `app.inject()`
// fakes an HTTP request without opening a port — perfect for tests.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';

const app = Fastify();

const schema = {
  body: {
    type: 'object',
    properties: {},
  },
};

app.post('/people', { schema }, async (request, reply) => {
  return request.body;
});

test('valid body', async () => {
  const res = await app.inject({ method: 'POST', url: '/people', payload: { name: 'Ada', age: 36 } });
  assert.equal(res.statusCode, 201);
  assert.deepEqual(res.json(), { created: 'Ada' });
});

test('invalid bodies are rejected with 400 before reaching the handler', async () => {
  for (const payload of [{}, { name: 'Ada', age: -1 }, { name: 'Ada', age: 'old' }]) {
    const res = await app.inject({ method: 'POST', url: '/people', payload });
    assert.equal(res.statusCode, 400, `expected 400 for ${JSON.stringify(payload)}`);
  }
});
