// apis1.js
//
// The `http` module: a web server with zero dependencies.
// Respond to every request with status 200 and the JSON `{ "hello": "world" }`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ hello: 'world' }));
});

test('JSON response', async (t) => {
  await new Promise((resolve) => server.listen(0, resolve)); // port 0 = pick any free port
  t.after(() => server.close());
  const { port } = server.address();

  const res = await fetch(`http://localhost:${port}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { hello: 'world' });
});
