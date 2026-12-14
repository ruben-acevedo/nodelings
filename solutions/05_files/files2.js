// files2.js
//
// The `path` module. Replace each ??? with a call to a `path` function.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';

const file = '/home/ada/projects/app/src/index.test.js';

test('path helpers', () => {
  assert.equal(path.basename(file), 'index.test.js');
  assert.equal(path.extname(file), '.js');
  assert.equal(path.dirname(file), '/home/ada/projects/app/src');
  assert.equal(path.basename(file, '.js'), 'index.test');
  assert.equal(path.join('docs', 'guide', '..', 'guide', 'intro.md'), 'docs/guide/intro.md');
});

test('resolve makes absolute paths', () => {
  const absolute = path.resolve('/srv', 'www', '../logs', 'app.log');
  const relative = path.relative('/srv/www', '/srv/logs/app.log');
  assert.equal(absolute, '/srv/logs/app.log');
  assert.equal(relative, '../logs/app.log');
});

test('change the extension of a file', () => {
  const { dir, name } = path.parse(file);
  const mapFile = path.format({ dir, name, ext: '.map' });
  assert.equal(mapFile, '/home/ada/projects/app/src/index.test.map');
});
