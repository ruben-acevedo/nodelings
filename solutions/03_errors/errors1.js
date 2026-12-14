// errors1.js
//
// JavaScript errors. `throw` any of the built-in error classes to signal a problem.
// Make `setVolume` throw the most fitting error type for each bad input.

import { test } from 'node:test';
import assert from 'node:assert/strict';

function setVolume(level) {
  if (typeof level !== 'number') throw new TypeError('level must be a number');
  if (level < 0 || level > 10) throw new RangeError('level must be between 0 and 10');
  return `volume set to ${level}`;
}

test('valid volume', () => {
  assert.equal(setVolume(5), 'volume set to 5');
});

test('wrong type throws a TypeError', () => {
  assert.throws(() => setVolume('loud'), TypeError);
});

test('out of range throws a RangeError', () => {
  assert.throws(() => setVolume(11), RangeError);
  assert.throws(() => setVolume(-1), RangeError);
});

test('errors are Error instances with a message and a stack', () => {
  try {
    setVolume('loud');
  } catch (err) {
    assert.ok(err instanceof Error);
    assert.ok(err.message.length > 0);
    assert.ok(err.stack.includes('setVolume'));
  }
});
