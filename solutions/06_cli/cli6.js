// cli6.js
//
// Colored output with chalk and with Node's built-in util.styleText.
// (figlet, for big ASCII-art banners, works the same way: it just returns a string.)

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Chalk } from 'chalk';
import { styleText } from 'node:util';

const chalk = new Chalk({ level: 1 }); // force basic colors, even when output is not a terminal

function status(passed) {
  return passed ? chalk.green('PASS') : chalk.bold.red('FAIL');
}

function warn(text) {
  return styleText('yellow', text, { validateStream: false });
}

test('chalk', () => {
  assert.equal(status(true), '\x1b[32mPASS\x1b[39m');
  assert.equal(status(false), '\x1b[1m\x1b[31mFAIL\x1b[39m\x1b[22m');
});

test('util.styleText', () => {
  assert.equal(warn('careful'), '\x1b[33mcareful\x1b[39m');
});
