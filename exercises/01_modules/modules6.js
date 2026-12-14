// I AM NOT DONE
// Read first: docs/01-modules.md
// modules6.js
//
// The `global` object. In a browser script, a top-level `var` becomes a property of
// `window`. In Node.js modules it does NOT — every module has its own scope.
// Make `appName` available to every module in the process.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const appName = 'nodelings';

test('global and globalThis are the same object in Node', () => {
  assert.equal(global, globalThis);
});

test('appName is a real global', () => {
  assert.equal(globalThis.appName, 'nodelings');
  // Code in *another* module would see it too:
  assert.equal(new Function('return appName')(), 'nodelings');
});
