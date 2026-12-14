// builtins4.js
//
// Common built-in modules, part 4: Buffer (binary data) and util.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import util from 'node:util';

test('Buffer and encodings', () => {
  const text = 'olá 🐢';
  const base64 = Buffer.from(text, 'utf8').toString('base64');
  const bytes = Buffer.byteLength(text);
  const decoded = Buffer.from(base64, 'base64').toString('utf8');
  assert.equal(base64, 'b2zDoSDwn5Ci');
  assert.equal(bytes, 9);
  assert.equal(decoded, text);
});

test('util.format and util.inspect', () => {
  const nested = { a: { b: { c: { d: 1 } } } };
  const line = util.format('%s has %d items', 'cart', 3);
  const shown = util.inspect(nested, { depth: null });
  assert.equal(line, 'cart has 3 items');
  assert.equal(shown, '{\n  a: { b: { c: { d: 1 } } }\n}');
});

test('util.types and util.isDeepStrictEqual', () => {
  assert.equal(util.types.isPromise(Promise.resolve()), true);
  assert.equal(util.isDeepStrictEqual({ x: [1] }, { x: [1] }), true);
});
