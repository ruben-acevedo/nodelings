// debugging2.js
//
// Memory leaks: memory that keeps growing because something still references
// objects you no longer need. The garbage collector (V8's GC) can only free
// objects nothing points to. Fix both leaks.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';

class Cache {
  constructor(max) {
    this.max = max;
    this.map = new Map();
  }
  set(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.max) this.map.delete(this.map.keys().next().value);
  }
  get(key) {
    return this.map.get(key);
  }
}

const bus = new EventEmitter();

async function handleRequest(id) {
  const onShutdown = () => console.log(`request ${id} interrupted`);
  bus.on('shutdown', onShutdown);
  await new Promise((r) => setImmediate(r)); // ...do the work
  bus.off('shutdown', onShutdown);
  return id;
}

test('the cache stays bounded', () => {
  const cache = new Cache(100);
  for (let i = 0; i < 10_000; i++) cache.set(`user:${i}`, { i });
  assert.equal(cache.map.size, 100);
  assert.deepEqual(cache.get('user:9999'), { i: 9999 });
  assert.equal(cache.get('user:0'), undefined);
});

test('listeners do not pile up', async () => {
  for (let i = 0; i < 50; i++) await handleRequest(i);
  assert.equal(bus.listenerCount('shutdown'), 0);
});

test('watching memory', () => {
  // process.memoryUsage() is your first tool to spot a leak: heapUsed should go up AND down.
  const { heapUsed, rss } = process.memoryUsage();
  assert.ok(heapUsed > 0 && rss > heapUsed);
});
