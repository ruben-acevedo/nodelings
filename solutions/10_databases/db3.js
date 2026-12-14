// db3.js
//
// Transactions: all or nothing. A transfer debits one account and credits another.
// If the credit fails, the debit must be undone.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INTEGER NOT NULL CHECK (balance >= 0));
  INSERT INTO accounts VALUES ('alice', 100), ('bob', 0);
`);
const update = db.prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?');

function transfer(from, to, amount) {
  db.exec('BEGIN');
  try {
    update.run(amount, to);
    update.run(-amount, from);
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

const balances = () => Object.fromEntries(db.prepare('SELECT id, balance FROM accounts').all().map((r) => [r.id, r.balance]));

test('successful transfer', () => {
  transfer('alice', 'bob', 30);
  assert.deepEqual(balances(), { alice: 70, bob: 30 });
});

test('failed transfer changes nothing', () => {
  assert.throws(() => transfer('alice', 'bob', 1000), /CHECK constraint failed/);
  assert.deepEqual(balances(), { alice: 70, bob: 30 });
});
