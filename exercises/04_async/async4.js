// I AM NOT DONE
// Read first: docs/04-async-programming.md
// async4.js
//
// async/await. Both functions below return the right results, but
// `loadAllFast` is too slow. Make it load every item concurrently.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

async function loadItem(id) {
  await sleep(50);
  return { id };
}

async function loadAllSequential(ids) {
  const items = [];
  for (const id of ids) items.push(await loadItem(id));
  return items;
}

async function loadAllFast(ids) {
  return loadAllSequential(ids);
}

test('sequential takes ~ n * 50ms', async () => {
  const start = performance.now();
  const items = await loadAllSequential([1, 2, 3]);
  assert.deepEqual(items, [{ id: 1 }, { id: 2 }, { id: 3 }]);
  assert.ok(performance.now() - start >= 140);
});

test('concurrent takes ~ 50ms', async () => {
  const start = performance.now();
  const items = await loadAllFast([1, 2, 3, 4, 5, 6]);
  assert.deepEqual(items.map((i) => i.id), [1, 2, 3, 4, 5, 6]);
  assert.ok(performance.now() - start < 200, 'too slow: run the loads concurrently');
});
