// threads1.js
//
// Child processes: run other programs (or other Node scripts) from Node.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

async function nodeEval(code) {
  const { stdout } = await execFileAsync(process.execPath, ['-e', code]);
  return stdout.trim();
}

function countLines(code) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', code]);
    let lines = 0;
    child.stdout.on('data', (chunk) => (lines += String(chunk).split('\n').length - 1));
    child.on('error', reject);
    child.on('close', () => resolve(lines));
  });
}

test('execFile', async () => {
  assert.equal(await nodeEval('console.log(2 ** 10)'), '1024');
});

test('spawn streams output', async () => {
  assert.equal(await countLines('for (let i = 0; i < 5; i++) console.log(i)'), 5);
});
