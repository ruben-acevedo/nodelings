// builtins2.js
//
// Common built-in modules, part 2: `crypto`. Hash data and store passwords safely.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

// Returns "salt:hash" (both hex).
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `${salt.toString('hex')}:${hash.toString('hex')}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':').map((h) => Buffer.from(h, 'hex'));
  return crypto.timingSafeEqual(crypto.scryptSync(password, salt, 64), hash);
}

test('sha256', () => {
  assert.equal(sha256('node'), '545ea538461003efdc8c81c244531b003f6f26cfccf6c0073b3239fdedf49446');
});

test('password hashing', () => {
  const stored = hashPassword('correct horse');
  assert.match(stored, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
  assert.notEqual(hashPassword('correct horse'), stored, 'same password, different salt -> different hash');
  assert.equal(verifyPassword('correct horse', stored), true);
  assert.equal(verifyPassword('wrong', stored), false);
});

test('random ids', () => {
  assert.match(crypto.randomUUID(), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
