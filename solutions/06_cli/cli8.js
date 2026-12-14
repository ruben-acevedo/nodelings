// cli8.js
//
// Progress bars (what the cli-progress package does for you).
// `renderBar(done, total, width)` returns e.g. "[█████░░░░░] 50%".

import { test } from 'node:test';
import assert from 'node:assert/strict';

function renderBar(done, total, width = 10) {
  const ratio = Math.min(Math.max(done / total, 0), 1);
  const filled = Math.round(width * ratio);
  return `[${'█'.repeat(filled)}${'░'.repeat(width - filled)}] ${Math.round(ratio * 100)}%`;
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
