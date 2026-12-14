// I AM NOT DONE
// Read first: docs/12-logging.md
// logging3.js
//
// HTTP request logging with morgan. Log every request as `<METHOD> <url> <status>`
// into the `log` array.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import morgan from 'morgan';

const log = [];
const stream = { write: (line) => log.push(line.trim()) };

const app = express();
app.use(morgan('combined'));
app.get('/ok', (req, res) => res.send('ok'));

test('request log', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://localhost:${server.address().port}`;
  await (await fetch(`${url}/ok`)).text();
  await (await fetch(`${url}/missing`)).text();
  assert.deepEqual(log, ['GET /ok 200', 'GET /missing 404']);
});
