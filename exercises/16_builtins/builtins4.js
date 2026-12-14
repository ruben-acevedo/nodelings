// I AM NOT DONE
// Read first: docs/16-common-built-in-modules.md
// builtins4.js
//
// Common built-in modules, part 4: Buffer (binary data) and util.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import util from 'node:util';

test('Buffer and encodings', () => {
  const text = 'olá 🐢';
  const base64 = text;
  const bytes = text.length;
  const decoded = base64;
  assert.equal(base64, 'b2zDoSDwn5Ci');
  assert.equal(bytes, 9);
  assert.equal(decoded, text);
});

test('util.format and util.inspect', () => {
  const nested = { a: { b: { c: { d: 1 } } } };
  const line = '%s has %d items';
  const shown = util.inspect(nested);
  assert.equal(line, 'cart has 3 items');
  assert.equal(shown, '{\n  a: { b: { c: { d: 1 } } }\n}');
});

test('util.types and util.isDeepStrictEqual', () => {
  assert.equal(util.types.isPromise(Promise.resolve()), true);
  assert.equal(util.isDeepStrictEqual({ x: [1] }, { x: [1] }), true);
});
