// I AM NOT DONE
// Read first: docs/04-async-programming.md
// async6.js
//
// The event loop. Predict the order in which these callbacks run and write it
// in `expected`. Don't change the code inside `test` — only the array.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

test('microtasks vs macrotasks', () => {
  // Runs in a fresh CommonJS process. (Inside an already-running promise/async function,
  // or at the top level of an ES module, the promise queue is drained before nextTick.)
  const script = `
    setTimeout(() => console.log('timeout'), 0);
    setImmediate(() => console.log('immediate'));
    Promise.resolve().then(() => console.log('promise'));
    process.nextTick(() => console.log('nextTick'));
    console.log('sync');
  `;
  const order = spawnSync(process.execPath, ['-e', script], { encoding: 'utf8' }).stdout.trim().split('\n');
  // setTimeout(0) vs setImmediate from the main module is not guaranteed, so we compare
  // only the first three.
  const expected = ['promise', 'sync', 'nextTick'];
  assert.deepEqual(order.slice(0, 3), expected);
});

test('inside an I/O callback', async () => {
  const order = [];
  await new Promise((done) => {
    fs.readFile(import.meta.filename, () => {
      setTimeout(() => {
        order.push('timeout');
        done();
      }, 0);
      setImmediate(() => order.push('immediate'));
    });
  });
  const expected = ['timeout', 'immediate'];
  assert.deepEqual(order, expected);
});
