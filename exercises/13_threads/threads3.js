// I AM NOT DONE
// Read first: docs/13-threads.md
// threads3.js
//
// The cluster module: run one copy of your server per CPU core. The script below
// is saved to a file and run in a child process; make the primary start WORKERS workers.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const script = `
  const cluster = require('node:cluster');
  const WORKERS = 3;
  if (cluster.isPrimary) {
    let online = 0;
    // fork the workers here
    cluster.on('message', (worker, msg) => {
      console.log(msg);
      if (++online === WORKERS) for (const w of Object.values(cluster.workers)) w.kill();
    });
  } else {
    process.send('worker ' + cluster.worker.id + ' ready');
  }
`;

test('primary forks the workers', () => {
  // cluster workers re-run the primary's script file, so it must be a real file
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'nodelings-')), 'server.cjs');
  writeFileSync(file, script);
  const r = spawnSync(process.execPath, [file], { encoding: 'utf8', timeout: 5000 });
  const lines = r.stdout.trim().split('\n').filter(Boolean).sort();
  assert.deepEqual(lines, ['worker 1 ready', 'worker 2 ready', 'worker 3 ready']);
});
