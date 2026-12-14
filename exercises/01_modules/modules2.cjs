// I AM NOT DONE
// Read first: docs/01-modules.md
// modules2.cjs
//
// Time to *export* from CommonJS. This file builds a tiny counter module and
// then requires itself to check what other files would see.

const { test } = require('node:test');
const assert = require('node:assert/strict');

let count = 0;
function increment() {
  count += 1;
  return count;
}
function reset() {
  count = 0;
}

exports = { increment, reset };

test('the module exposes increment and reset', () => {
  const counter = require(__filename);
  assert.equal(typeof counter.increment, 'function');
  assert.equal(typeof counter.reset, 'function');
  counter.reset();
  assert.equal(counter.increment(), 1);
  assert.equal(counter.increment(), 2);
});
