// npm2.js
//
// Every npm package is described by its package.json.
// THIS TIME, EDIT THE FILE `exercises/02_npm/my-package/package.json` so that:
//   1. "name" is a valid npm name: "my-package"
//   2. "version" is valid semver: "1.0.0"
//   3. it is an ES module package ("type")
//   4. it has a "test" script that runs `node --test`
//   5. it has a "start" script that runs `node index.js`
//   6. vitest is moved from "dependencies" to "devDependencies"
//   7. it exposes a CLI command called "my-cli" that runs "./cli.js" (the "bin" field)
// Then come back here and remove the marker.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = {
  name: 'my-package',
  version: '1.0.0',
  type: 'module',
  main: 'index.js',
  bin: { 'my-cli': './cli.js' },
  scripts: { test: 'node --test', start: 'node index.js' },
  devDependencies: { vitest: '^3.0.0' },
};

test('valid name and version', () => {
  assert.match(pkg.name, /^[a-z0-9][a-z0-9._-]*$/);
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
});

test('it is an ES module package', () => {
  assert.equal(pkg.type, 'module');
});

test('scripts', () => {
  assert.equal(pkg.scripts?.test, 'node --test');
  assert.equal(pkg.scripts?.start, 'node index.js');
});

test('dev dependencies', () => {
  assert.equal(pkg.dependencies?.vitest, undefined);
  assert.equal(pkg.devDependencies?.vitest, '^3.0.0');
});

test('bin', () => {
  assert.deepEqual(pkg.bin, { 'my-cli': './cli.js' });
});
