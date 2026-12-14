// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files7.js
//
// Watching files. Implement `waitForChange(file)`: resolve with the file name the
// first time the file changes, then stop watching.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { watch, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

async function waitForChange(file) {
  // Leaving a `for await` loop (return/break) closes the watcher for you.
  for await (const event of watch(file)) {
    return event;
  }
}

test('detects a change', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const file = path.join(dir, 'watched.txt');
  await writeFile(file, 'v1');
  const changed = waitForChange(file);
  setTimeout(() => writeFile(file, 'v2'), 50);
  assert.equal(await changed, 'watched.txt');
});
