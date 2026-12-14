// db1.js
//
// Working with databases using a native driver. Node.js ships with SQLite
// (`node:sqlite`) — no server to install. ':memory:' keeps the DB in RAM.
// (Drivers for PostgreSQL — `pg` — or MySQL — `mysql2` — follow the same idea.)

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE)');

function addUser(name, email) {
  const result = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run(name, email);
  return Number(result.lastInsertRowid);
}

function findUser(id) {
  return db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(id);
}

function countUsers() {
  return db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
}

test('insert and query', () => {
  const id = addUser('Ada', 'ada@example.com');
  addUser('Grace', 'grace@example.com');
  assert.equal(id, 1);
  assert.deepEqual({ ...findUser(id) }, { id: 1, name: 'Ada', email: 'ada@example.com' });
  assert.equal(findUser(99), undefined);
  assert.equal(countUsers(), 2);
});

test('constraints are enforced by the database', () => {
  assert.throws(() => addUser('Ada again', 'ada@example.com'), /UNIQUE constraint failed/);
});
