// I AM NOT DONE
// Read first: docs/01-modules.md
// modules1.cjs
//
// CommonJS (CJS) is Node's original module system: `require()` to import,
// `module.exports` to export. Files ending in `.cjs` are always CommonJS.
//
// Import `greet` and `shout` from ./lib/greet.cjs.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const greet = require('./lib/greet.cjs');
const shout = require('./lib/greet.cjs');

test('greet', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});

test('shout', () => {
  assert.equal(shout('Ada'), 'HELLO, ADA!');
});
