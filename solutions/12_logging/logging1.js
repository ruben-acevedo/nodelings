// logging1.js
//
// Logging basics. Build a tiny structured logger:
//   const log = createLogger({ level: 'info', stdout, stderr })
//   log.info('server started', { port: 3000 })
//     -> stdout: {"level":"info","msg":"server started","port":3000}\n
// Messages below `level` are dropped; 'warn' and 'error' go to stderr.

import { test } from 'node:test';
import assert from 'node:assert/strict';

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };

function createLogger({ level, stdout, stderr }) {
  const logger = {};
  for (const name of Object.keys(LEVELS)) {
    logger[name] = (msg, fields = {}) => {
      if (LEVELS[name] < LEVELS[level]) return;
      const line = JSON.stringify({ level: name, msg, ...fields }) + '\n';
      (LEVELS[name] >= LEVELS.warn ? stderr : stdout).write(line);
    };
  }
  return logger;
}

test('structured logger', () => {
  const out = [];
  const err = [];
  const log = createLogger({ level: 'info', stdout: { write: (l) => out.push(l) }, stderr: { write: (l) => err.push(l) } });
  log.debug('noisy details');
  log.info('server started', { port: 3000 });
  log.error('db down', { retry: true });
  assert.deepEqual(out, ['{"level":"info","msg":"server started","port":3000}\n']);
  assert.deepEqual(err, ['{"level":"error","msg":"db down","retry":true}\n']);
});
