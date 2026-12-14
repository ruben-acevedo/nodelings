// npm4.js
//
// npm workspaces let one repository (a "monorepo") hold several packages that
// depend on each other. Configure the root package.json and the commands.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const rootPackageJson = {
  name: 'my-monorepo',
  private: true,
  workspaces: ['packages/*'],
};

const commands = {
  testApi: 'npm run test --workspace=api',
  buildAll: 'npm run build --workspaces',
};

test('root package declares workspaces', () => {
  assert.ok(Array.isArray(rootPackageJson.workspaces), 'workspaces must be an array');
  assert.deepEqual(rootPackageJson.workspaces, ['packages/*']);
  assert.equal(rootPackageJson.private, true, 'workspace roots should be private');
});

test('workspace commands', () => {
  assert.match(commands.testApi, /^npm run test (--workspace[= ]api|-w api)$/);
  assert.match(commands.buildAll, /^npm run build (--workspaces|-ws)$/);
});
