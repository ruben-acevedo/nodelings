// I AM NOT DONE
// Read first: docs/02-npm.md
// npm3.js
//
// The npm command line. Fill in the exact command for each task.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const answers = {
  // install express locally and save it to "dependencies"
  installLocal: '???',
  // install typescript globally so `tsc` works everywhere
  installGlobal: '???',
  // install vitest as a dev dependency (short flag)
  installDev: '???',
  // run the create-vite package's binary without installing it
  runWithoutInstall: '???',
  // list packages that have newer versions available
  listOutdated: '???',
  // install exactly what package-lock.json says, deleting node_modules first
  cleanInstall: '???',
  // run the "build" script from package.json
  runScript: '???',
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
