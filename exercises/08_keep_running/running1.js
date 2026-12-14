// I AM NOT DONE
// Read first: docs/08-keep-app-running.md
// running1.js
//
// Keeping the app running while you develop: restart automatically on every save.
// Fill in the package.json scripts and nodemon config below.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const scripts = {
  start: 'node server.js',
  // restart server.js on changes, using Node's built-in watch mode
  dev: '???',
  // same, but with nodemon
  'dev:nodemon': '???',
};

// nodemon.json: watch only the "src" folder, and only .js and .json files
const nodemonConfig = {
};

test('scripts', () => {
  assert.equal(scripts.dev, 'node --watch server.js');
  assert.equal(scripts['dev:nodemon'], 'nodemon server.js');
});

test('nodemon config', () => {
  assert.deepEqual(nodemonConfig.watch, ['src']);
  assert.deepEqual(nodemonConfig.ext.split(',').sort(), ['js', 'json']);
});

test('node --watch really restarts', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const file = path.join(dir, 'app.js');
  await writeFile(file, 'console.log("v1")');
  const child = spawn(process.execPath, scripts.dev.replace('server.js', file).split(' ').slice(1), { cwd: dir });
  let out = '';
  const seen = (text) =>
    new Promise((resolve) => {
      const check = () => out.includes(text) && resolve();
      child.stdout.on('data', (c) => { out += c; check(); });
      check();
    });
  await seen('v1');
  await writeFile(file, 'console.log("v2")');
  await seen('v2');
  child.kill();
});
