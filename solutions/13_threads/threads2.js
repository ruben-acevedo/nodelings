// threads2.js
//
// Worker threads: run CPU-heavy JavaScript in parallel without blocking the event
// loop. Compute Fibonacci numbers in workers.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Worker } from 'node:worker_threads';
import { once } from 'node:events';

// The worker's code (normally a separate file: new Worker('./fib-worker.js')).
const workerCode = `
  const { parentPort, workerData } = require('node:worker_threads');
  const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));
  parentPort.postMessage(fib(workerData));
`;

async function fibInWorker(n) {
  const worker = new Worker(workerCode, { eval: true, workerData: n });
  const [result] = await once(worker, 'message');
  return result;
}

test('one worker', async () => {
  assert.equal(await fibInWorker(20), 6765);
});

test('several workers in parallel', async () => {
  const results = await Promise.all([25, 26, 27].map(fibInWorker));
  assert.deepEqual(results, [75025, 121393, 196418]);
});

test('the event loop stays free while workers compute', async () => {
  let ticks = 0;
  const timer = setInterval(() => ticks++, 1);
  await fibInWorker(30);
  clearInterval(timer);
  assert.ok(ticks > 0, 'timers kept running');
});
