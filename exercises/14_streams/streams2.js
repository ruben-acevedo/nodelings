// I AM NOT DONE
// Read first: docs/14-streams.md
// streams2.js
//
// Transform streams and pipeline. Build an `upperCase` transform and a CSV-to-JSON
// line converter, then chain them with `pipeline`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable, Transform, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

function upperCase() {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk);
    },
  });
}

function collect(into) {
  return new Writable({
    write(chunk, encoding, callback) {
      into.push(String(chunk));
      callback();
    },
  });
}

test('transform', async () => {
  const out = [];
  await pipeline(Readable.from(['hello ', 'streams']), collect(out));
  assert.equal(out.join(''), 'HELLO STREAMS');
});

test('pipeline propagates errors', async () => {
  const failing = new Transform({
    transform(chunk, enc, cb) {
      cb(new Error('bad chunk'));
    },
  });
  await assert.rejects(pipeline(Readable.from(['x']), failing, collect([])), { message: 'bad chunk' });
});
