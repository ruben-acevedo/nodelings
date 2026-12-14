// async5.js
//
// Timers: setTimeout and setInterval.
//   1. `countdown(n, onTick)` calls onTick(n), onTick(n-1) ... onTick(1), one every 10ms,
//      then stops and resolves.
//   2. `debounce(fn, ms)` returns a function that only calls `fn` once calls stop
//      for `ms` milliseconds (classic search-as-you-type helper).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

function countdown(n, onTick) {
  return new Promise((resolve) => {
    let current = n;
    const handle = setInterval(() => {
      onTick(current);
      current -= 1;
      if (current === 0) {
        clearInterval(handle);
        resolve();
      }
    }, 10);
  });
}

function debounce(fn, ms) {
  let handle;
  return (...args) => {
    clearTimeout(handle);
    handle = setTimeout(() => fn(...args), ms);
  };
}

test('countdown', async () => {
  const ticks = [];
  await countdown(3, (n) => ticks.push(n));
  assert.deepEqual(ticks, [3, 2, 1]);
});

test('debounce', async () => {
  const calls = [];
  const search = debounce((q) => calls.push(q), 20);
  search('n');
  search('no');
  search('nod');
  await sleep(50);
  search('node');
  await sleep(50);
  assert.deepEqual(calls, ['nod', 'node']);
});
