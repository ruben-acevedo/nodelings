// I AM NOT DONE
// Read first: docs/06-command-line-apps.md
// cli3.js
//
// .env files keep configuration (and secrets!) out of your code. Never commit the
// real .env — commit a `.env.example` instead. Parse ./.env.example two ways.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import dotenv from 'dotenv';
import { spawnSync } from 'node:child_process';

const envFile = `${import.meta.dirname}/.env.example`;
const text = readFileSync(envFile, 'utf8');

const expected = { PORT: '8080', DB_URL: 'postgres://localhost/app', DEBUG: 'true' };

test('built-in util.parseEnv', () => {
  assert.deepEqual({ ...JSON.parse(text) }, expected);
});

test('the dotenv package', () => {
  assert.deepEqual(dotenv.config(), expected);
});

test('node --env-file', () => {
  const args = ['-p', 'process.env.DB_URL'];
  const r = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(r.stdout.trim(), 'postgres://localhost/app');
});
