// debugging3.js
//
// Measuring performance: the core idea behind APM (Application Performance
// Monitoring) tools like OpenTelemetry, Datadog or New Relic. Implement `timed`,
// which runs an async function and returns its result plus how long it took.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';

async function timed(name, fn) {
  performance.mark(`${name}:start`);
  const result = await fn();
  performance.mark(`${name}:end`);
  const { duration } = performance.measure(name, `${name}:start`, `${name}:end`);
  return { result, duration };
}

test('measure an async operation', async () => {
  const { result, duration } = await timed('slow-query', async () => {
    await sleep(50);
    return 'rows';
  });
  assert.equal(result, 'rows');
  assert.ok(duration >= 45 && duration < 500, `duration was ${duration}`);
  assert.equal(performance.getEntriesByName('slow-query')[0].entryType, 'measure');
});
