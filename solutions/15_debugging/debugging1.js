// debugging1.js
//
// Debugging Node.js. Fill in the right answers, then actually try them on any
// exercise: `node --inspect-brk exercises/00_intro/intro2.js`.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const answers = {
  inspect: 'node --inspect app.js',
  inspectBreak: 'node --inspect-brk app.js',
  statement: 'debugger',
  cliDebugger: 'node inspect app.js',
  port: 9229,
};

test('debugger knowledge', () => {
  assert.equal(answers.inspect, 'node --inspect app.js');
  assert.equal(answers.inspectBreak, 'node --inspect-brk app.js');
  assert.equal(answers.statement.replace(';', ''), 'debugger');
  assert.equal(answers.cliDebugger, 'node inspect app.js');
  assert.equal(answers.port, 9229);
});
