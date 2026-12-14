// quiz3.js
//
// Quiz 3: APIs + databases. Build `createApp(db)`, an Express REST API for todos
// stored in SQLite (table: todos(id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0)).
//   GET    /todos       -> 200 [{ id, title, done }]   (done is a boolean!)
//   POST   /todos       -> body { title }; 201 { id, title, done: false }; 400 { error: 'title is required' }
//   PATCH  /todos/:id   -> body { done }; 200 updated todo; 404 { error: 'not found' }
//   DELETE /todos/:id   -> 204; 404 { error: 'not found' }

import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { DatabaseSync } from 'node:sqlite';

function createApp(db) {
  db.exec('CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER DEFAULT 0)');
  const toJson = (row) => ({ id: row.id, title: row.title, done: Boolean(row.done) });
  const find = db.prepare('SELECT * FROM todos WHERE id = ?');

  const app = express();
  app.use(express.json());

  app.get('/todos', (req, res) => {
    res.json(db.prepare('SELECT * FROM todos ORDER BY id').all().map(toJson));
  });

  app.post('/todos', (req, res) => {
    const { title } = req.body ?? {};
    if (typeof title !== 'string' || title.trim() === '') return res.status(400).json({ error: 'title is required' });
    const { lastInsertRowid } = db.prepare('INSERT INTO todos (title) VALUES (?)').run(title);
    res.status(201).json(toJson(find.get(Number(lastInsertRowid))));
  });

  app.patch('/todos/:id', (req, res) => {
    const { changes } = db.prepare('UPDATE todos SET done = ? WHERE id = ?').run(req.body.done ? 1 : 0, Number(req.params.id));
    if (changes === 0) return res.status(404).json({ error: 'not found' });
    res.json(toJson(find.get(Number(req.params.id))));
  });

  app.delete('/todos/:id', (req, res) => {
    const { changes } = db.prepare('DELETE FROM todos WHERE id = ?').run(Number(req.params.id));
    if (changes === 0) return res.status(404).json({ error: 'not found' });
    res.status(204).end();
  });

  return app;
}

test('todo REST API', async (t) => {
  const server = createApp(new DatabaseSync(':memory:')).listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://localhost:${server.address().port}`;
  const call = async (method, path, body) => {
    const res = await fetch(url + path, {
      method,
      headers: { 'content-type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: res.status === 204 ? null : await res.json() };
  };

  assert.deepEqual(await call('GET', '/todos'), { status: 200, body: [] });
  assert.deepEqual(await call('POST', '/todos', { title: 'write docs' }), { status: 201, body: { id: 1, title: 'write docs', done: false } });
  assert.deepEqual(await call('POST', '/todos', {}), { status: 400, body: { error: 'title is required' } });
  await call('POST', '/todos', { title: 'ship it' });
  assert.deepEqual(await call('PATCH', '/todos/1', { done: true }), { status: 200, body: { id: 1, title: 'write docs', done: true } });
  assert.deepEqual(await call('PATCH', '/todos/9', { done: true }), { status: 404, body: { error: 'not found' } });
  assert.deepEqual(await call('DELETE', '/todos/2'), { status: 204, body: null });
  assert.deepEqual(await call('DELETE', '/todos/2'), { status: 404, body: { error: 'not found' } });
  assert.deepEqual((await call('GET', '/todos')).body, [{ id: 1, title: 'write docs', done: true }]);
});
