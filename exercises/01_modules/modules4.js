// I AM NOT DONE
// Read first: docs/01-modules.md
// modules4.js
//
// Now export from ESM. The test imports this very file and checks what it
// exposes. Export `slugify` as a named export and `VERSION`... also as a named
// export, and make the `Logger` class the default export.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as self from './modules4.js';

function slugify(text) {
  return text.toLowerCase().trim().replace(/\s+/g, '-');
}

const VERSION = '1.0.0';

class Logger {
  log(msg) {
    return `[log] ${msg}`;
  }
}

test('named exports', () => {
  assert.equal(self.slugify('Hello Node World'), 'hello-node-world');
  assert.equal(self.VERSION, '1.0.0');
});

test('default export', () => {
  assert.equal(new self.default().log('hi'), '[log] hi');
});
