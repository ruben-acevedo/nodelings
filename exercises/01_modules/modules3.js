// I AM NOT DONE
// Read first: docs/01-modules.md
// modules3.js
//
// ES Modules (ESM) are the standard JavaScript module system. This project's
// package.json has "type": "module", so every `.js` file here is ESM.
// Note that ESM imports need the full file extension.
//
// Import the default export (`square`) and the named exports (`PI`, `circleArea`).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { square } from './lib/shapes';
import PI from './lib/shapes';

test('default export', () => {
  assert.equal(square(4), 16);
});

test('named exports', () => {
  assert.equal(PI, 3.14159);
  assert.equal(circleArea(1), PI);
});
