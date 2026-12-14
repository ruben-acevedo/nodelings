// async8.js
//
// Turning events into promises and async iterators.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter, once, on } from 'node:events';

const sensor = new EventEmitter();

async function nextReading() {
  const [value] = await once(sensor, 'reading');
  return value;
}

// Collect readings until a 'stop' value arrives.
async function collectUntilStop() {
  const values = [];
  for await (const [value] of on(sensor, 'reading')) {
    if (value === 'stop') break;
    values.push(value);
  }
  return values;
}

test('await a single event', async () => {
  setTimeout(() => sensor.emit('reading', 21.5), 5);
  assert.equal(await nextReading(), 21.5);
});

test('iterate over events', async () => {
  setTimeout(() => {
    sensor.emit('reading', 1);
    sensor.emit('reading', 2);
    sensor.emit('reading', 3);
    sensor.emit('reading', 'stop');
  }, 5);
  assert.deepEqual(await collectUntilStop(), [1, 2, 3]);
});
