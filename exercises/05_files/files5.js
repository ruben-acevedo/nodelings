// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files5.js
//
// Finding files with glob patterns. ./data looks like this:
//   data/README.md
//   data/notes/a.md
//   data/notes/b.md
//   data/notes/c.txt

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { glob } from 'node:fs/promises';

async function find(pattern) {
  const results = [];
  for await (const file of glob(pattern, { cwd: `${import.meta.dirname}/data` })) results.push(file);
  return results.sort();
}

test('glob patterns', async () => {
  assert.deepEqual(await find('???'), ['notes/a.md', 'notes/b.md']);
  assert.deepEqual(await find('???'), ['README.md', 'notes/a.md', 'notes/b.md']);
  assert.deepEqual(await find('???'), ['notes/a.md', 'notes/b.md', 'notes/c.txt']);
});
