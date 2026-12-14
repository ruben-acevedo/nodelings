// I AM NOT DONE
// Read first: docs/03-error-handling.md
// quiz1.js
//
// Quiz 1: modules + npm + errors.
// Write `loadConfig(file)`, which reads a JSON config file and returns it.
// It must throw a `ConfigError` (exported, extends Error, name 'ConfigError') when:
//   - the file does not exist          -> message 'config file not found'
//   - the file is not valid JSON       -> message 'invalid JSON'
//   - `port` is not an integer 1-65535 -> message 'invalid port'
// The ConfigError must keep the original error (if any) as `cause`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

export class ConfigError {}

export async function loadConfig(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
const fixture = async (name, content) => {
  const file = path.join(dir, name);
  await writeFile(file, content);
  return file;
};

test('valid config', async () => {
  const file = await fixture('ok.json', '{"port": 8080}');
  assert.deepEqual(await loadConfig(file), { port: 8080 });
});

test('missing file', async () => {
  await assert.rejects(loadConfig(path.join(dir, 'nope.json')), (err) => {
    assert.ok(err instanceof ConfigError && err instanceof Error);
    assert.equal(err.name, 'ConfigError');
    assert.equal(err.message, 'config file not found');
    assert.equal(err.cause.code, 'ENOENT');
    return true;
  });
});

test('invalid JSON', async () => {
  const file = await fixture('bad.json', '{port: 80');
  await assert.rejects(loadConfig(file), (err) => {
    assert.equal(err.message, 'invalid JSON');
    assert.ok(err.cause instanceof SyntaxError);
    return true;
  });
});

test('invalid port', async () => {
  for (const port of ['80', 0, 70000, 3.5]) {
    const file = await fixture('port.json', JSON.stringify({ port }));
    await assert.rejects(loadConfig(file), { name: 'ConfigError', message: 'invalid port' });
  }
});
