// I AM NOT DONE
// Read first: docs/07-building-and-consuming-apis.md
// apis2.js
//
// Routing and request bodies with plain `http`. Implement a tiny notes API:
//   GET  /notes  -> 200, JSON array of notes
//   POST /notes  -> body { "text": "..." }; 201 with the created note { id, text }
//                   400 with { "error": "text is required" } if text is missing
//   anything else -> 404 with { "error": "not found" }

import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const notes = [];

function send(res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  return req.body;
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (pathname === '/notes') return send(res, 200, notes);
});

test('notes API', async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const url = `http://localhost:${server.address().port}`;
  const post = (body) => fetch(`${url}/notes`, { method: 'POST', body: JSON.stringify(body) });

  let res = await post({ text: 'buy milk' });
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { id: 1, text: 'buy milk' });

  res = await post({});
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { error: 'text is required' });

  res = await fetch(`${url}/notes`);
  assert.deepEqual(await res.json(), [{ id: 1, text: 'buy milk' }]);

  res = await fetch(`${url}/nope`);
  assert.equal(res.status, 404);
});
