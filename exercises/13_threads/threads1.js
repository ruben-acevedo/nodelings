// I AM NOT DONE
// Read first: docs/13-threads.md
// threads1.js
//
// Child processes: run other programs (or other Node scripts) from Node.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

async function nodeEval(code) {
  return execFileAsync(process.execPath, [code]);
}

function countLines(code) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', code]);
    let lines = 0;
    child.on('close', () => resolve(lines));
  });
}

test('execFile', async () => {
  assert.equal(await nodeEval('console.log(2 ** 10)'), '1024');
});

test('spawn streams output', async () => {
  assert.equal(await countLines('for (let i = 0; i < 5; i++) console.log(i)'), 5);
});
