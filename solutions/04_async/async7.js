// async7.js
//
// EventEmitter: the building block behind streams, servers and sockets.
// Make `Order` an EventEmitter that emits:
//   - 'item'  (name, price) for each `add(name, price)`
//   - 'paid'  (total)       when `pay()` is called
//   - 'error' (Error)       when `pay()` is called on an empty order

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';

class Order extends EventEmitter {
  constructor() {
    super();
    this.total = 0;
  }
  add(name, price) {
    this.total += price;
    this.emit('item', name, price);
  }
  pay() {
    if (this.total === 0) return this.emit('error', new Error('empty order'));
    this.emit('paid', this.total);
  }
}

test('item and paid events', () => {
  const order = new Order();
  const items = [];
  let paid = null;
  order.on('item', (name, price) => items.push(`${name}:${price}`));
  order.once('paid', (total) => (paid = total));
  order.add('coffee', 3);
  order.add('cake', 4);
  order.pay();
  assert.deepEqual(items, ['coffee:3', 'cake:4']);
  assert.equal(paid, 7);
});

test('error event', () => {
  const order = new Order();
  let error;
  order.on('error', (err) => (error = err));
  order.pay();
  assert.equal(error.message, 'empty order');
});
