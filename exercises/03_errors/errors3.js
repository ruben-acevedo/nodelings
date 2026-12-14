// I AM NOT DONE
// Read first: docs/03-error-handling.md
// errors3.js
//
// System errors. Make `readConfig` return the default config when the file
// does not exist, but still fail loudly for any other problem.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const DEFAULT_CONFIG = { port: 3000 };

async function readConfig(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (err) {
    throw err;
  }
}

test('missing file -> default config', async () => {
  assert.deepEqual(await readConfig('./does-not-exist.json'), DEFAULT_CONFIG);
});

test('other errors still propagate (reading a directory -> EISDIR)', async () => {
  await assert.rejects(readConfig(import.meta.dirname), { code: 'EISDIR' });
});
