// errors5.js
//
// Handling async errors. Fix `safeFetchUser` so it returns `null` instead of
// rejecting, and make `fetchMany` report failures instead of crashing.

import { test } from 'node:test';
import assert from 'node:assert/strict';

async function fetchUser(id) {
  if (id < 0) throw new Error(`invalid id ${id}`);
  return { id };
}

async function safeFetchUser(id) {
  try {
    return await fetchUser(id);
  } catch {
    return null;
  }
}

// Returns { ok: [...users], failed: [...error messages] }
async function fetchMany(ids) {
  const results = await Promise.allSettled(ids.map(fetchUser));
  return {
    ok: results.filter((r) => r.status === 'fulfilled').map((r) => r.value),
    failed: results.filter((r) => r.status === 'rejected').map((r) => r.reason.message),
  };
}

test('safeFetchUser swallows the rejection', async () => {
  assert.deepEqual(await safeFetchUser(1), { id: 1 });
  assert.equal(await safeFetchUser(-1), null);
});

test('fetchMany collects failures', async () => {
  const result = await fetchMany([1, -2, 3]);
  assert.deepEqual(result.ok, [{ id: 1 }, { id: 3 }]);
  assert.deepEqual(result.failed, ['invalid id -2']);
});
