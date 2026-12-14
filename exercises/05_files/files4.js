// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files4.js
//
// Directories with fs: create, list, inspect and delete.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, readdir, stat, rm, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Returns [{ name, size }] for the FILES (not folders) directly inside `dir`, sorted by name.
async function listFiles(dir) {
  const names = await readdir(dir);
  return names.map((name) => ({ name, size: 0 }));
}

test('create, list, delete', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const nested = path.join(root, 'a', 'b', 'c');
  await mkdir(nested);
  await writeFile(path.join(root, 'a', 'hello.txt'), 'hello');
  await writeFile(path.join(root, 'a', 'empty.txt'), '');

  assert.deepEqual(await listFiles(path.join(root, 'a')), [
    { name: 'empty.txt', size: 0 },
    { name: 'hello.txt', size: 5 },
  ]);

  await rm(root);
  await assert.rejects(stat(root), { code: 'ENOENT' });
});
