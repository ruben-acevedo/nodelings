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
  const entries = await readdir(dir, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile());
  const result = await Promise.all(
    files.map(async (e) => ({ name: e.name, size: (await stat(path.join(dir, e.name))).size })),
  );
  return result.sort((a, b) => a.name.localeCompare(b.name));
}

test('create, list, delete', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const nested = path.join(root, 'a', 'b', 'c');
  await mkdir(nested, { recursive: true });
  await writeFile(path.join(root, 'a', 'hello.txt'), 'hello');
  await writeFile(path.join(root, 'a', 'empty.txt'), '');

  assert.deepEqual(await listFiles(path.join(root, 'a')), [
    { name: 'empty.txt', size: 0 },
    { name: 'hello.txt', size: 5 },
  ]);

  await rm(root, { recursive: true, force: true });
  await assert.rejects(stat(root), { code: 'ENOENT' });
});
