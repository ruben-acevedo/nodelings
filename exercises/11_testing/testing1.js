// I AM NOT DONE
// Read first: docs/11-testing.md
// testing1.js
//
// Writing tests with Node's built-in test runner (`node --test`). Every exercise
// in this course has used it! Now it's your turn: each assertion below uses the
// wrong tool. Pick the right `assert.*` function for each one.

import { test } from 'node:test';
import assert from 'node:assert/strict';

function parseUser(json) {
  const user = JSON.parse(json);
  if (!user.name) throw new TypeError('name is required');
  return { name: user.name, tags: user.tags ?? [] };
}

async function fetchScore(id) {
  if (id < 0) throw new RangeError('bad id');
  return 10;
}

test('parses a user', () => {
  assert.equal(parseUser('{"name":"Ada"}'), { name: 'Ada', tags: [] });
});

test('rejects users without a name', () => {
  assert.equal(parseUser('{}'), TypeError);
});

test('async errors', async () => {
  assert.throws(() => fetchScore(-1), RangeError);
});

test('string patterns', () => {
  const id = `user_${Date.now()}`;
  assert.equal(id, 'user_');
});
