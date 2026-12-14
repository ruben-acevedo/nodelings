// I AM NOT DONE
// Read first: docs/11-testing.md
// testing2.js
//
// Suites and hooks. The tests share state, so they pass or fail depending on
// order. Make every test independent with a hook.

import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

class Cart {
  items = [];
  add(item, price) {
    this.items.push({ item, price });
  }
  total() {
    return this.items.reduce((sum, i) => sum + i.price, 0);
  }
}

describe('Cart', () => {
  const cart = new Cart();

  it('starts empty', () => {
    assert.equal(cart.total(), 0);
  });

  it('adds items', () => {
    cart.add('book', 20);
    assert.equal(cart.total(), 20);
  });

  it('adds more items', () => {
    cart.add('pen', 2);
    cart.add('ink', 5);
    assert.equal(cart.total(), 7);
  });
});
