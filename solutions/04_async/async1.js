// async1.js
//
// Callbacks: the original way Node.js does async work. Implement `readJson`
// using the callback-based `fs.readFile`, following the error-first convention.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function readJson(file, callback) {
  fs.readFile(file, 'utf8', (err, text) => {
    if (err) return callback(err);
    let data;
    try {
      data = JSON.parse(text);
    } catch (parseErr) {
      return callback(parseErr);
    }
    callback(null, data);
  });
}

const pkgPath = path.join(import.meta.dirname, '..', '..', 'package.json');

test('success: callback(null, data)', (t, done) => {
  readJson(pkgPath, (err, pkg) => {
    assert.equal(err, null);
    assert.equal(pkg.name, 'nodelings');
    done();
  });
});

test('failure: callback(err)', (t, done) => {
  readJson('missing.json', (err, data) => {
    assert.equal(err.code, 'ENOENT');
    assert.equal(data, undefined);
    done();
  });
});

test('invalid JSON is an error too, not a crash', (t, done) => {
  readJson(import.meta.filename, (err) => {
    assert.ok(err instanceof SyntaxError);
    done();
  });
});
