// errors7.js
//
// The call stack and stack traces. Every function call pushes a frame onto the
// call stack; an Error snapshots it. Implement `whoThrew(err)` to return the name
// of the function where the error was created.

import { test } from 'node:test';
import assert from 'node:assert/strict';

function whoThrew(err) {
  const frame = err.stack.split('\n')[1].trim(); // "at innerMost (file:///...)"
  return frame.slice(3).split(' ')[0];
}

function outer() { return middle(); }
function middle() { return innerMost(); }
function innerMost() { throw new Error('boom'); }

test('find the function that threw', () => {
  try {
    outer();
  } catch (err) {
    assert.equal(whoThrew(err), 'innerMost');
    // the full trace contains the whole chain of callers
    assert.ok(err.stack.indexOf('innerMost') < err.stack.indexOf('middle'));
    assert.ok(err.stack.indexOf('middle') < err.stack.indexOf('outer'));
    return;
  }
  assert.fail('outer() should throw');
});
