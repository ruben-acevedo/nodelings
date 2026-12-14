// cli5.js
//
// commander: the most popular library for building CLIs. Build a `calc` program:
//   calc add <a> <b> [--precision <digits>]   -> prints the sum with `precision` decimals (default 0)
//   calc --version                             -> prints 1.0.0

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Command } from 'commander';

function createProgram(print) {
  const program = new Command('calc');
  program.exitOverride(); // throw instead of calling process.exit, so we can test
  program.configureOutput({ writeOut: print, writeErr: print });
  program.version('1.0.0');
  program
    .command('add')
    .argument('<a>', 'first number')
    .argument('<b>', 'second number')
    .option('-p, --precision <digits>', 'decimal places', '0')
    .action((a, b, opts) => print((Number(a) + Number(b)).toFixed(Number(opts.precision))));
  return program;
}

const run = (args) => {
  const output = [];
  try {
    createProgram((s) => output.push(String(s).trim())).parse(args, { from: 'user' });
  } catch (err) {
    if (!err.code?.startsWith('commander.')) throw err;
  }
  return output.join('\n');
};

test('add', () => {
  assert.equal(run(['add', '2', '3']), '5');
});

test('options', () => {
  assert.equal(run(['add', '0.1', '0.2', '--precision', '2']), '0.30');
  assert.equal(run(['add', '1', '1', '-p', '1']), '2.0');
});

test('version', () => {
  assert.equal(run(['--version']), '1.0.0');
});
