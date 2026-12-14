// intro3.js
//
// There are several ways to run Node.js code: a file (`node app.js`), the REPL
// (just `node`), or a string with `-e` / `-p`. Below we run Node from Node.
// Fill in the flags so each command prints what the test expects.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const node = (...args) => spawnSync(process.execPath, args, { encoding: 'utf8' });

test('evaluate a string and print with console.log', () => {
  const result = node('-e', 'console.log(6 * 7)');
  assert.equal(result.stdout.trim(), '42');
});

test('evaluate an expression and print its value automatically', () => {
  const result = node('-p', '[1, 2, 3].map((n) => n * 2).join(",")');
  assert.equal(result.stdout.trim(), '2,4,6');
});

test('print the Node.js version', () => {
  const result = node('--version');
  assert.equal(result.stdout.trim(), process.version);
});
