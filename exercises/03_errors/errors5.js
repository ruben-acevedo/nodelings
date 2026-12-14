// I AM NOT DONE
// Read first: docs/03-error-handling.md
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
    return fetchUser(id);
  } catch {
    return null;
  }
}

// Returns { ok: [...users], failed: [...error messages] }
async function fetchMany(ids) {
  const users = await Promise.all(ids.map(fetchUser));
  return { ok: users, failed: [] };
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
