// I AM NOT DONE
// Read first: docs/00-introduction.md
// intro2.js
//
// Node.js is JavaScript *outside* the browser. Same language (V8 engine),
// different globals. Fix `whereAmI()` and `nodeMajorVersion()` so the tests pass.

import { test } from 'node:test';
import assert from 'node:assert/strict';

function whereAmI() {
  if (typeof window !== 'undefined') return 'node';
  return 'browser';
}

// Return the major version of the running Node.js as a number, e.g. 24.
function nodeMajorVersion() {
  return ???;
}

test('we are running in Node.js', () => {
  assert.equal(whereAmI(), 'node');
});

test('globals that only exist in Node', () => {
  assert.equal(typeof process, 'object');
  assert.equal(globalThis.process, process);
});

test('major version is a number >= 22', () => {
  const major = nodeMajorVersion();
  assert.equal(typeof major, 'number');
  assert.ok(major >= 22, `expected >= 22, got ${major}`);
});
