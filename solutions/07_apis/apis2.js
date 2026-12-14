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
  let body = '';
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && pathname === '/notes') return send(res, 200, notes);
  if (req.method === 'POST' && pathname === '/notes') {
    const { text } = await readJson(req);
    if (!text) return send(res, 400, { error: 'text is required' });
    const note = { id: notes.length + 1, text };
    notes.push(note);
    return send(res, 201, note);
  }
  send(res, 404, { error: 'not found' });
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
