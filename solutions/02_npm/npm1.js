// npm1.js
//
// npm uses Semantic Versioning (semver) for every package. In package.json,
// "express": "^5.1.0" does NOT mean "exactly 5.1.0".
//
// Implement `satisfies(version, range)` for exact versions, `^` and `~` ranges.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const parse = (v) => v.split('.').map(Number);
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

function satisfies(version, range) {
  const v = parse(version);
  const op = range[0];
  if (op !== '^' && op !== '~') return cmp(v, parse(range)) === 0;
  const min = parse(range.slice(1));
  if (cmp(v, min) < 0) return false;
  let max;
  if (op === '~') max = [min[0], min[1] + 1, 0];
  else if (min[0] > 0) max = [min[0] + 1, 0, 0];
  else max = [0, min[1] + 1, 0];
  return cmp(v, max) < 0;
}

test('exact versions', () => {
  assert.equal(satisfies('1.2.3', '1.2.3'), true);
  assert.equal(satisfies('1.2.4', '1.2.3'), false);
});

test('caret allows minor and patch updates', () => {
  assert.equal(satisfies('1.9.0', '^1.2.3'), true);
  assert.equal(satisfies('1.2.2', '^1.2.3'), false);
  assert.equal(satisfies('2.0.0', '^1.2.3'), false);
});

test('tilde allows only patch updates', () => {
  assert.equal(satisfies('1.2.9', '~1.2.3'), true);
  assert.equal(satisfies('1.3.0', '~1.2.3'), false);
});

test('caret on 0.x is stricter', () => {
  assert.equal(satisfies('0.2.9', '^0.2.3'), true);
  assert.equal(satisfies('0.3.0', '^0.2.3'), false);
});
