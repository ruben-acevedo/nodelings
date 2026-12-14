// errors2.js
//
// User-specified errors: create your own error classes so callers can tell
// failures apart with `instanceof` and react to them (e.g. HTTP 404 vs 500).

import { test } from 'node:test';
import assert from 'node:assert/strict';

class NotFoundError extends Error {
  constructor(resource, options) {
    super(`${resource} not found`, options);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

const users = new Map([[1, 'Ada']]);

function findUser(id) {
  if (!users.has(id)) {
    const dbError = new Error(`no row with id=${id}`);
    throw new NotFoundError('User', { cause: dbError });
  }
  return users.get(id);
}

test('custom errors are real errors', () => {
  const err = new NotFoundError('Book');
  assert.ok(err instanceof Error);
  assert.ok(err instanceof NotFoundError);
  assert.equal(err.message, 'Book not found');
  assert.equal(err.name, 'NotFoundError');
  assert.equal(err.statusCode, 404);
  assert.ok(err.stack.startsWith('NotFoundError: Book not found'));
});

test('the original error is kept as the cause', () => {
  assert.throws(() => findUser(2), (err) => {
    assert.ok(err instanceof NotFoundError);
    assert.equal(err.cause.message, 'no row with id=2');
    return true;
  });
});
