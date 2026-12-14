// streams1.js
//
// Readable streams: data that arrives piece by piece (files, HTTP bodies, stdin...).
// Process it chunk by chunk instead of loading everything in memory.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';

async function countBytes(stream) {
  let bytes = 0;
  for await (const chunk of stream) bytes += chunk.length;
  return bytes;
}

// An infinite stream of numbers, produced lazily by a generator.
function* naturals() {
  let n = 1;
  while (true) yield n++;
}

async function firstN(stream, n) {
  const result = [];
  for await (const value of stream) {
    result.push(value);
    if (result.length === n) break; // breaking destroys the stream
  }
  return result;
}

test('count bytes of a file in 64-byte chunks', async () => {
  const file = import.meta.filename;
  const stream = createReadStream(file, { highWaterMark: 64 });
  assert.equal(await countBytes(stream), (await stat(file)).size);
});

test('lazy infinite stream', async () => {
  assert.deepEqual(await firstN(Readable.from(naturals()), 5), [1, 2, 3, 4, 5]);
});
