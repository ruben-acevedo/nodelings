// I AM NOT DONE
// Read first: docs/15-more-debugging.md
// debugging1.js
//
// Debugging Node.js. Fill in the right answers, then actually try them on any
// exercise: `node --inspect-brk exercises/00_intro/intro2.js`.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const answers = {
  // flag that enables the inspector (debugger) for app.js
  inspect: '???',
  // flag that enables the inspector AND pauses before the first line runs
  inspectBreak: '???',
  // the JavaScript statement that pauses execution when a debugger is attached
  statement: '???',
  // command that starts Node's built-in CLI debugger for app.js
  cliDebugger: '???',
  // which default port does the inspector listen on?
  port: 0,
};

test('debugger knowledge', () => {
  assert.equal(answers.inspect, 'node --inspect app.js');
  assert.equal(answers.inspectBreak, 'node --inspect-brk app.js');
  assert.equal(answers.statement.replace(';', ''), 'debugger');
  assert.equal(answers.cliDebugger, 'node inspect app.js');
  assert.equal(answers.port, 9229);
});
