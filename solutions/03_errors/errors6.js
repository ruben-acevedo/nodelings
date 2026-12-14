// errors6.js
//
// Uncaught exceptions. When an error is never caught, Node prints the stack
// trace and exits with code 1. A last-resort handler lets you log it your way
// and choose the exit code. Edit the `script` so that, when it crashes, it:
//   - prints `fatal: <message>` to stderr
//   - exits with code 2

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const script = `
  process.on('uncaughtException', (err) => {
    console.error('fatal: ' + err.message);
    process.exit(2);
  });
  setTimeout(() => {
    throw new Error('database connection lost');
  }, 10);
`;

test('crashing process exits with our code and message', () => {
  const result = spawnSync(process.execPath, ['-e', script], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(result.stderr.trim(), 'fatal: database connection lost');
});
