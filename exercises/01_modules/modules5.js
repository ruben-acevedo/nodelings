// I AM NOT DONE
// Read first: docs/01-modules.md
// modules5.js
//
// Mixing worlds: ESM importing CommonJS, and the ESM replacements for the CJS-only
// variables `require`, `__dirname` and `__filename`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { legacyAdd } from './lib/legacy.cjs';
const require = ???;
const here = __dirname;

test('import a CommonJS module from ESM', () => {
  assert.equal(legacyAdd(2, 3), 5);
});

test('require still works through createRequire', () => {
  const { greet } = require('./lib/greet.cjs');
  assert.equal(greet('Node'), 'Hello, Node!');
});

test('the directory of this file', () => {
  assert.equal(path.basename(here), '01_modules');
});
