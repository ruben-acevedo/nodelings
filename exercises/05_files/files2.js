// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files2.js
//
// The `path` module. Replace each ??? with a call to a `path` function.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';

const file = '/home/ada/projects/app/src/index.test.js';

test('path helpers', () => {
  assert.equal(???, 'index.test.js');
  assert.equal(???, '.js');
  assert.equal(???, '/home/ada/projects/app/src');
  assert.equal(???, 'index.test');
  assert.equal(???, 'docs/guide/intro.md'); // from 'docs', 'guide', '..', 'guide', 'intro.md'
});

test('resolve makes absolute paths', () => {
  const absolute = path.join('/srv', 'www', '../logs', 'app.log');
  const relative = path.join('/srv/www', '/srv/logs/app.log');
  assert.equal(absolute, '/srv/logs/app.log');
  assert.equal(relative, '../logs/app.log');
});

test('change the extension of a file', () => {
  const { dir, name } = path.parse(file);
  const mapFile = file + '.map';
  assert.equal(mapFile, '/home/ada/projects/app/src/index.test.map');
});
