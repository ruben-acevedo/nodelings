// async3.js
//
// Promise combinators. Pick the right one for each function.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

const delayed = (value, ms, fail = false) =>
  sleep(ms).then(() => {
    if (fail) throw new Error(`${value} failed`);
    return value;
  });

// Resolve with every result, in order.
function allOf(promises) {
  return Promise.all(promises);
}

// Resolve with whichever promise settles first.
function fastest(promises) {
  return Promise.race(promises);
}

// Resolve with the first promise that SUCCEEDS, ignoring failures.
function firstSuccess(promises) {
  return Promise.any(promises);
}

// Reject with Error('timeout') if `promise` takes longer than `ms`.
function withTimeout(promise, ms) {
  const timeout = sleep(ms).then(() => { throw new Error('timeout'); });
  return Promise.race([promise, timeout]);
}

test('allOf', async () => {
  assert.deepEqual(await allOf([delayed('a', 20), delayed('b', 5)]), ['a', 'b']);
});

test('fastest', async () => {
  assert.equal(await fastest([delayed('slow', 30), delayed('fast', 5)]), 'fast');
});

test('firstSuccess', async () => {
  assert.equal(await firstSuccess([delayed('x', 5, true), delayed('y', 15)]), 'y');
});

test('withTimeout', async () => {
  assert.equal(await withTimeout(delayed('ok', 5), 50), 'ok');
  await assert.rejects(withTimeout(delayed('late', 100), 10), { message: 'timeout' });
});
