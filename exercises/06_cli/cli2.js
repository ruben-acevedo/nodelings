// I AM NOT DONE
// Read first: docs/06-command-line-apps.md
// cli2.js
//
// Environment variables and exit codes.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

function getPort(env) {
  return env.PORT;
}

const run = (code, env = {}) =>
  spawnSync(process.execPath, ['-e', code], { encoding: 'utf8', env: { ...process.env, ...env } });

test('reading env vars', () => {
  assert.equal(getPort({ PORT: '8080' }), 8080);
  assert.equal(getPort({}), 3000);
  assert.equal(getPort({ PORT: 'banana' }), 3000);
});

test('env vars are passed to child processes', () => {
  const r = run('console.log(process.env.GREETING)', {});
  assert.equal(r.stdout.trim(), 'hola');
});

test('exit codes', () => {
  const ok = run('console.log("fine")');
  const failed = run('console.log("oops")');
  assert.equal(ok.status, 0);
  assert.equal(failed.status, 3);
});
