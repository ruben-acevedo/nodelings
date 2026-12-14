// logging2.js
//
// winston: a full-featured logger with levels, formats and transports
// (console, files, HTTP, ...). Configure it to:
//   - drop 'debug' messages (level 'info')
//   - output JSON with a `label` of 'api'

import { test } from 'node:test';
import assert from 'node:assert/strict';
import winston from 'winston';
import { PassThrough } from 'node:stream';

const stream = new PassThrough();
const lines = [];
stream.on('data', (c) => lines.push(JSON.parse(c)));

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(winston.format.label({ label: 'api' }), winston.format.json()),
  transports: [new winston.transports.Stream({ stream })],
});

test('winston', async () => {
  logger.debug('hidden');
  logger.info('user created', { userId: 7 });
  logger.warn('slow query');
  await new Promise((r) => setImmediate(r));
  assert.deepEqual(lines, [
    { level: 'info', message: 'user created', userId: 7, label: 'api' },
    { level: 'warn', message: 'slow query', label: 'api' },
  ]);
});
