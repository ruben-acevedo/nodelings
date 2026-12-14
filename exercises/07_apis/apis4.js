// I AM NOT DONE
// Read first: docs/07-building-and-consuming-apis.md
// apis4.js
//
// Express: the classic Node.js web framework. Build a books API:
//   GET  /books      -> all books
//   GET  /books/:id  -> one book, or 404 { error: 'book not found' }
//   POST /books      -> create from JSON body { title }, respond 201 with { id, title }

import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';

const books = [{ id: 1, title: 'Eloquent JavaScript' }];

const app = express();
app.get('/books', (req, res) => res.send(books));

test('books API', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://localhost:${server.address().port}`;

  let res = await fetch(`${url}/books/1`);
  assert.deepEqual(await res.json(), { id: 1, title: 'Eloquent JavaScript' });

  res = await fetch(`${url}/books/42`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { error: 'book not found' });

  res = await fetch(`${url}/books`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'Node.js Design Patterns' }),
  });
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { id: 2, title: 'Node.js Design Patterns' });

  res = await fetch(`${url}/books`);
  assert.equal((await res.json()).length, 2);
});
