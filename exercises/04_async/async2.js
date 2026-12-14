// I AM NOT DONE
// Read first: docs/04-async-programming.md
// async2.js
//
// Promises. Wrap the callback-style `legacyDivide` in a promise-returning
// function, first by hand, then with `util.promisify`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import util from 'node:util';

function legacyDivide(a, b, callback) {
  setImmediate(() => {
    if (b === 0) callback(new Error('division by zero'));
    else callback(null, a / b);
  });
}

function divide(a, b) {
  return legacyDivide(a, b);
}

const divide2 = ???;

test('hand-made promise', async () => {
  assert.equal(await divide(10, 2), 5);
  await assert.rejects(divide(1, 0), { message: 'division by zero' });
});

test('util.promisify', async () => {
  assert.equal(await divide2(9, 3), 3);
  await assert.rejects(divide2(1, 0), { message: 'division by zero' });
});

test('then / catch / finally chain', async () => {
  const log = [];
  await divide(8, 2)
    .then((n) => divide(n, 0))
    .then(() => log.push('never'))
    .catch((err) => log.push(err.message))
    .finally(() => log.push('done'));
  assert.deepEqual(log, ['division by zero', 'done']);
});
