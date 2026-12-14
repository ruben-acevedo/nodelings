// cli1.js
//
// Command line arguments. `process.argv` holds the raw arguments; `util.parseArgs`
// turns them into something useful.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs } from 'node:util';
import { spawnSync } from 'node:child_process';

// Return only the arguments the user typed.
function userArgs(argv) {
  return argv.slice(2);
}

function parseCli(args) {
  return parseArgs({
    args,
    allowPositionals: true,
    options: {
      name: { type: 'string', short: 'n', default: 'world' },
      verbose: { type: 'boolean', short: 'v', default: false },
    },
  });
}

test('process.argv', () => {
  const r = spawnSync(process.execPath, ['-e', 'console.log(JSON.stringify(process.argv))', 'a', 'b'], { encoding: 'utf8' });
  const argv = JSON.parse(r.stdout);
  assert.deepEqual(userArgs(['/usr/bin/node', '/app/cli.js', 'a', 'b']), ['a', 'b']);
  assert.deepEqual(argv.slice(1), ['a', 'b']); // with -e there is no script path
});

test('parseArgs', () => {
  const { values, positionals } = parseCli(['greet', '--name', 'Ada', '-v']);
  assert.deepEqual(positionals, ['greet']);
  assert.equal(values.name, 'Ada');
  assert.equal(values.verbose, true);
});

test('defaults and short flags', () => {
  const { values } = parseCli(['-n', 'Grace']);
  assert.equal(values.name, 'Grace');
  assert.equal(values.verbose, false);
  assert.equal(parseCli([]).values.name, 'world');
});
