// I AM NOT DONE
// Read first: docs/16-common-built-in-modules.md
// builtins1.js
//
// Common built-in modules, part 1: `os`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';

function systemSummary() {
  return {};
}

test('system summary', () => {
  const s = systemSummary();
  assert.equal(s.platform, process.platform);
  assert.ok(Number.isInteger(s.cpus) && s.cpus >= 1);
  assert.ok(Number.isInteger(s.memoryGB));
  assert.equal(s.tmp, os.tmpdir());
});

test('portable line endings', () => {
  const lines = ['a', 'b'].join('\n');
  assert.equal(lines, `a${os.EOL}b`);
});
