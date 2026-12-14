// I AM NOT DONE
// Read first: docs/05-working-with-files.md
// files1.cjs
//
// __dirname, __filename and process.cwd() (CommonJS edition — in ESM use
// import.meta.dirname / import.meta.filename).
// Fix `dataDir` so it works no matter where the process is started from.

const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const thisFile = '???';
const dataDir = path.join(process.cwd(), 'data');

test('__filename points to this file', () => {
  assert.equal(path.basename(thisFile), 'files1.cjs');
  assert.ok(path.isAbsolute(thisFile));
});

test('dataDir is next to this file, independent of cwd', () => {
  const original = process.cwd();
  process.chdir('/');
  try {
    assert.ok(fs.existsSync(path.join(dataDir, 'README.md')), `${dataDir} has no README.md`);
  } finally {
    process.chdir(original);
  }
});
