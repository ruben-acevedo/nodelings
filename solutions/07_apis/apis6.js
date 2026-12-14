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
    required: ['name'],
    properties: {
      name: { type: 'string', minLength: 1 },
      age: { type: 'integer', minimum: 0 },
    },
  },
};

app.post('/people', { schema }, async (request, reply) => {
  reply.code(201);
  return { created: request.body.name };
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
