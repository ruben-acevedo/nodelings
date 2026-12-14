# 7. Building & Consuming APIs

> Roadmap: [Building & Consuming APIs](https://roadmap.sh/nodejs) · Exercises: `exercises/07_apis`

## The `http` module

Everything else in this chapter builds on it.

```js
import http from 'node:http';
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }
  res.statusCode = 404;
  res.end();
});
server.listen(3000, () => console.log('http://localhost:3000'));
```

- `req` is a readable stream (`for await (const chunk of req)` reads the body), and `res` is a writable stream.
- Status codes: `200` OK, `201` Created, `204` No Content, `400` Bad Request, `401` Unauthorized, `403` Forbidden,
  `404` Not Found, `409` Conflict, `422` Unprocessable, `500` Internal Server Error.
- REST: resources as URLs (`/books/42`), verbs as methods (GET read, POST create, PUT/PATCH update, DELETE remove).

## Frameworks

### Express

The most widely used framework: routing plus a middleware pipeline.

```js
import express from 'express';
const app = express();
app.use(express.json());                                     // parse JSON bodies
app.get('/books/:id', (req, res) => res.json({ id: req.params.id }));
app.post('/books', (req, res) => res.status(201).json(req.body));
app.use((err, req, res, next) => res.status(500).json({ error: err.message })); // error handler (4 args, last)
app.listen(3000);
```

A middleware is `(req, res, next) => {}`. It can modify `req`/`res`, respond, or call `next()`. Express 5 forwards
rejected promises from async handlers to the error handler.

### Fastify

Focused on performance and developer experience: JSON Schema validation and serialization, plugins, logging
(pino) built in, and `inject()` for testing without a network.

```js
import Fastify from 'fastify';
const app = Fastify({ logger: true });
app.post('/people', {
  schema: { body: { type: 'object', required: ['name'], properties: { name: { type: 'string' } } } },
}, async (request, reply) => { reply.code(201); return { created: request.body.name }; });
await app.listen({ port: 3000 });
```

### NestJS

An opinionated, TypeScript-first framework inspired by Angular: modules, controllers, providers and dependency
injection, decorators. It runs on top of Express or Fastify. A good fit for large teams that want structure.

```ts
@Controller('cats')
export class CatsController {
  constructor(private cats: CatsService) {}
  @Get(':id') findOne(@Param('id') id: string) { return this.cats.find(id); }
}
```

Start with `npx @nestjs/cli new my-app`.

### Hono

A tiny framework built on Web standards (`Request`/`Response`) that runs on Node.js, Deno, Bun, Cloudflare Workers
and other edge runtimes.

```js
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
const app = new Hono();
app.get('/hello/:name', (c) => c.json({ hello: c.req.param('name') }));
serve(app); // on Node.js; app.request('/hello/x') for tests
```

## Making API calls

### fetch (built-in)

```js
const res = await fetch('https://api.example.com/users', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ name: 'Ada' }),
  signal: AbortSignal.timeout(5000),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);  // fetch does NOT reject on 4xx/5xx
const data = await res.json();
```

### axios, ky, got

| | Highlights |
|---|---|
| [axios](https://axios-http.com/) | Rejects on non-2xx, interceptors, automatic JSON, works in browser and Node |
| [ky](https://github.com/sindresorhus/ky) | Small wrapper over `fetch`: retries, hooks, `.json()` shortcut, throws on errors |
| [got](https://github.com/sindresorhus/got) | Node-only, feature-rich: retries, streams, pagination, hooks |

```js
const { data } = await axios.get('/users/1', { baseURL, timeout: 5000 });
const user = await ky.get('users/1', { prefixUrl: baseURL }).json();
const user2 = await got('users/1', { prefixUrl: baseURL }).json();
```

## Authentication

### jsonwebtoken (JWT)

A JWT is `header.payload.signature` (base64url). The server signs it, the client sends it back in
`Authorization: Bearer <token>`, and the server verifies the signature. No session storage needed.

```js
import jwt from 'jsonwebtoken';
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
const payload = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid or expired
```

The payload is **encoded, not encrypted**: never put secrets in it. Keep tokens short-lived.

### Passport.js

Authentication middleware for Express with 500+ *strategies* (local username/password, JWT, Google, GitHub, OAuth,
SAML...). Each strategy implements "how do I identify this request?", and Passport plugs it into your routes.

```js
passport.use(new LocalStrategy(async (username, password, done) => {
  const user = await users.find(username);
  if (!user || !(await verify(password, user.hash))) return done(null, false);
  done(null, user);
}));
app.post('/login', passport.authenticate('local', { session: false }), (req, res) => res.json(req.user));
```

## Exercises

| Exercise | Topic |
|---|---|
| `apis1` | `http.createServer`, JSON responses |
| `apis2` | Routing, request bodies, status codes |
| `apis3` | `fetch`: errors, POST, timeouts |
| `apis4` | Express routes and params |
| `apis5` | Express middleware and error handling |
| `apis6` | Fastify with schema validation |
| `apis7` | Hono |
| `apis8` | JWT authentication |

## Further reading

- [HTTP API](https://nodejs.org/api/http.html) · [Anatomy of an HTTP transaction](https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction)
- [Express](https://expressjs.com/) · [Fastify](https://fastify.dev/) · [NestJS](https://docs.nestjs.com/) · [Hono](https://hono.dev/)
- [jwt.io](https://jwt.io/introduction) · [Passport](https://www.passportjs.org/)
