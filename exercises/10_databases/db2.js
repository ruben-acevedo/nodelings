// I AM NOT DONE
// Read first: docs/10-working-with-databases.md
// db2.js
//
// SQL injection. `searchProducts` is wide open: a malicious search term can read
// (or delete!) anything. Fix it with parameters.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, hidden INTEGER DEFAULT 0);
  INSERT INTO products (name, hidden) VALUES ('keyboard', 0), ('mouse', 0), ('secret prototype', 1);
`);

function searchProducts(term) {
  return db.prepare(`SELECT name FROM products WHERE hidden = 0 AND name LIKE '%${term}%'`).all();
}

test('normal search', () => {
  assert.deepEqual(searchProducts('key').map((r) => r.name), ['keyboard']);
});

test('injection attempt finds nothing', () => {
  const attack = "' OR 1=1 --";
  assert.deepEqual(searchProducts(attack), []);
});
