// I AM NOT DONE
// Read first: docs/06-command-line-apps.md
// cli8.js
//
// Progress bars (what the cli-progress package does for you).
// `renderBar(done, total, width)` returns e.g. "[█████░░░░░] 50%".

import { test } from 'node:test';
import assert from 'node:assert/strict';

function renderBar(done, total, width = 10) {
  return `[] ${done / total}%`;
}

test('render bars', () => {
  assert.equal(renderBar(0, 4), '[░░░░░░░░░░] 0%');
  assert.equal(renderBar(2, 4), '[█████░░░░░] 50%');
  assert.equal(renderBar(4, 4), '[██████████] 100%');
  assert.equal(renderBar(1, 3, 6), '[██░░░░] 33%');
});

test('out of range values are clamped', () => {
  assert.equal(renderBar(9, 4, 4), '[████] 100%');
  assert.equal(renderBar(-1, 4, 4), '[░░░░] 0%');
});

test('live update in a terminal', () => {
  // This is how you'd animate it (not checked by the test):
  //   process.stdout.write('\r' + renderBar(i, total));
  assert.ok(true);
});
