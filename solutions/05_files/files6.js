// files6.js
//
// fs-extra: a popular npm package that removes the boilerplate from common
// file tasks. Implement `backupSettings` with fs-extra helpers:
//   1. write `settings` as JSON to <root>/config/deep/settings.json (folders don't exist yet!)
//   2. copy the whole <root>/config folder to <root>/backup
//   3. return the settings read back from the backup

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fse from 'fs-extra';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

async function backupSettings(root, settings) {
  const file = path.join(root, 'config', 'deep', 'settings.json');
  await fse.outputJson(file, settings);
  await fse.copy(path.join(root, 'config'), path.join(root, 'backup'));
  return fse.readJson(path.join(root, 'backup', 'deep', 'settings.json'));
}

test('backup with fs-extra', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'nodelings-'));
  const restored = await backupSettings(root, { theme: 'dark', fontSize: 14 });
  assert.deepEqual(restored, { theme: 'dark', fontSize: 14 });
  assert.equal(await fse.pathExists(path.join(root, 'backup', 'deep', 'settings.json')), true);
});
