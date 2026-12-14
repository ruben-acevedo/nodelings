// npm3.js
//
// The npm command line. Fill in the exact command for each task.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const answers = {
  installLocal: 'npm install express',
  installGlobal: 'npm install -g typescript',
  installDev: 'npm install -D vitest',
  runWithoutInstall: 'npx create-vite',
  listOutdated: 'npm outdated',
  cleanInstall: 'npm ci',
  runScript: 'npm run build',
};

const normalize = (s) => s.trim().replace(/\s+/g, ' ').replace(/^npm i /, 'npm install ');

test('npm commands', () => {
  assert.equal(normalize(answers.installLocal), 'npm install express');
  assert.ok(['npm install -g typescript', 'npm install --global typescript'].includes(normalize(answers.installGlobal)));
  assert.equal(normalize(answers.installDev), 'npm install -D vitest');
  assert.equal(normalize(answers.runWithoutInstall), 'npx create-vite');
  assert.equal(normalize(answers.listOutdated), 'npm outdated');
  assert.equal(normalize(answers.cleanInstall), 'npm ci');
  assert.equal(normalize(answers.runScript), 'npm run build');
});
