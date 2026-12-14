// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files3.js
//
// Reading and writing files with `node:fs/promises`. Implement a tiny append-only
// journal stored in a text file, one entry per line.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, appendFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

async function createJournal(file) {
  await writeFile(file, '');
}

async function addEntry(file, text) {
  await writeFile(file, text + '\n');
}

async function readEntries(file) {
  return readFile(file);
}

test('journal', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const file = path.join(dir, 'journal.txt');
  await createJournal(file);
  await addEntry(file, 'learned fs');
  await addEntry(file, 'learned path');
  assert.deepEqual(await readEntries(file), ['learned fs', 'learned path']);
});

test('creating an existing journal fails instead of wiping it', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const file = path.join(dir, 'journal.txt');
  await createJournal(file);
  await addEntry(file, 'precious');
  await assert.rejects(createJournal(file), { code: 'EEXIST' });
  assert.deepEqual(await readEntries(file), ['precious']);
});
