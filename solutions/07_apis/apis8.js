// apis8.js
//
// Authentication with JSON Web Tokens (jsonwebtoken). (Passport.js wraps strategies
// like this — JWT, sessions, OAuth — behind one middleware interface.)
//   POST /login  { username, password } -> { token } if password is 'hunter2', else 401
//   GET  /me     requires a valid Bearer token -> { username }, else 401

import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import jwt from 'jsonwebtoken';

const SECRET = 'change-me'; // in real life: process.env.JWT_SECRET

const app = express();
app.use(express.json());

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (password !== 'hunter2') return res.status(401).json({ error: 'bad credentials' });
  res.json({ token: jwt.sign({ username }, SECRET, { expiresIn: '1h' }) });
});

function auth(req, res, next) {
  const [scheme, token] = (req.get('authorization') ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'missing token' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'invalid token' });
  }
}

app.get('/me', auth, (req, res) => res.json({ username: req.user.username }));

test('JWT auth flow', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://localhost:${server.address().port}`;
  const login = (body) =>
    fetch(`${url}/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

  assert.equal((await login({ username: 'ada', password: 'wrong' })).status, 401);

  const { token } = await (await login({ username: 'ada', password: 'hunter2' })).json();
  assert.equal(token.split('.').length, 3, 'a JWT has three dot-separated parts');

  let res = await fetch(`${url}/me`, { headers: { authorization: `Bearer ${token}` } });
  assert.deepEqual(await res.json(), { username: 'ada' });

  res = await fetch(`${url}/me`);
  assert.equal(res.status, 401);

  const forged = jwt.sign({ username: 'admin' }, 'not-the-secret');
  res = await fetch(`${url}/me`, { headers: { authorization: `Bearer ${forged}` } });
  assert.equal(res.status, 401);
});
