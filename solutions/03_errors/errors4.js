// errors4.js
//
// Assertion errors. Use `assert` inside `transfer` to enforce its rules:
//   - `amount` must be a positive number
//   - the source account must have enough balance

import { test } from 'node:test';
import assert from 'node:assert/strict';

function transfer(from, to, amount) {
  assert.ok(typeof amount === 'number' && amount > 0, 'amount must be positive');
  assert.ok(from.balance >= amount, 'insufficient funds');
  from.balance -= amount;
  to.balance += amount;
}

test('valid transfer', () => {
  const a = { balance: 100 };
  const b = { balance: 0 };
  transfer(a, b, 40);
  assert.deepEqual([a.balance, b.balance], [60, 40]);
});

test('negative amounts are rejected', () => {
  assert.throws(() => transfer({ balance: 100 }, { balance: 0 }, -5), {
    name: 'AssertionError',
    code: 'ERR_ASSERTION',
    message: 'amount must be positive',
  });
});

test('overdraft is rejected', () => {
  assert.throws(() => transfer({ balance: 10 }, { balance: 0 }, 50), {
    code: 'ERR_ASSERTION',
    message: 'insufficient funds',
  });
});
