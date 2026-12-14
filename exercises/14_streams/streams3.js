// I AM NOT DONE
// Read first: docs/14-streams.md
// streams3.js
//
// Real-world streaming: compress and decompress files with zlib without ever
// loading them fully in memory.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createReadStream, createWriteStream } from 'node:fs';
import { readFile, writeFile, stat, mkdtemp } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import zlib from 'node:zlib';
import { tmpdir } from 'node:os';
import path from 'node:path';

async function gzipFile(src, dest) {
  await writeFile(dest, await readFile(src));
}

async function gunzipFile(src, dest) {
  await writeFile(dest, await readFile(src));
}

test('round trip', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const original = path.join(dir, 'log.txt');
  await writeFile(original, 'the same line over and over\n'.repeat(10_000));

  await gzipFile(original, `${original}.gz`);
  const [before, after] = await Promise.all([stat(original), stat(`${original}.gz`)]);
  assert.ok(after.size < before.size / 10, 'the gzip file should be much smaller');

  await gunzipFile(`${original}.gz`, `${original}.copy`);
  assert.equal(await readFile(`${original}.copy`, 'utf8'), await readFile(original, 'utf8'));
});
