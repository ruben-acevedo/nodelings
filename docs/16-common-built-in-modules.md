# 16. Common Built-in Modules

> Roadmap: [Common Built-in Modules](https://roadmap.sh/nodejs) · Exercises: `exercises/16_builtins`

Node.js ships with a big standard library. Import built-ins with the `node:` prefix. Before installing a package,
check whether core already does it.

| Module | What for | Seen in |
|---|---|---|
| `node:fs`, `node:path` | files and paths | [ch. 5](05-working-with-files.md) |
| `node:http`, `node:https`, `node:net` | servers and sockets | [ch. 7](07-building-and-consuming-apis.md) |
| `node:events` | EventEmitter | [ch. 4](04-async-programming.md) |
| `node:stream`, `node:zlib` | streaming, compression | [ch. 14](14-streams.md) |
| `node:child_process`, `node:cluster`, `node:worker_threads` | parallelism | [ch. 13](13-threads.md) |
| `node:test`, `node:assert` | testing | [ch. 11](11-testing.md) |
| `node:sqlite` | embedded database | [ch. 10](10-working-with-databases.md) |
| `node:os` | machine info | below |
| `node:crypto` | hashing, random, encryption | below |
| `node:url` / `URL` | URLs and query strings | below |
| `Buffer`, `node:util` | binary data, helpers | below |
| `node:readline` | line-by-line input | [ch. 6](06-command-line-apps.md) |
| `node:timers/promises` | promise timers | [ch. 4](04-async-programming.md) |
| `node:perf_hooks` | performance measurement | [ch. 15](15-more-debugging.md) |

## os

```js
import os from 'node:os';
os.platform();            // 'linux' | 'darwin' | 'win32'
os.availableParallelism(); // how many workers/processes to run
os.totalmem(); os.freemem();
os.homedir(); os.tmpdir(); os.hostname();
os.EOL;                   // '\n' or '\r\n'
```

## crypto

```js
import crypto from 'node:crypto';
crypto.randomUUID();                                         // ids
crypto.randomBytes(32).toString('hex');                      // tokens
crypto.createHash('sha256').update(data).digest('hex');      // checksums (NOT for passwords)
crypto.createHmac('sha256', secret).update(body).digest('hex'); // signed webhooks
crypto.scryptSync(password, salt, 64);                       // password hashing (slow + salted on purpose)
crypto.timingSafeEqual(a, b);                                // compare secrets
```

Use a slow, salted algorithm for passwords: scrypt (built-in), argon2 or bcrypt. Never use a plain sha256 hash.

## URL and URLSearchParams

```js
const url = new URL('https://example.com/search?q=node&page=2');
url.hostname;                  // 'example.com'
url.searchParams.get('q');     // 'node'
url.searchParams.set('page', '3');
url.href;                      // properly encoded
new URL('/api', 'https://example.com'); // resolve relative URLs
```

## Buffer

Raw bytes (files, sockets, crypto). A string is characters, a Buffer is bytes.

```js
const buf = Buffer.from('olá', 'utf8');
buf.length;                 // 4 bytes (á is 2 bytes) vs 'olá'.length === 3
buf.toString('base64');     // 'b2zDoQ=='
Buffer.from('b2zDoQ==', 'base64').toString(); // 'olá'
Buffer.concat([a, b]);
```

## util

```js
import util from 'node:util';
util.promisify(fn);                         // callbacks -> promises
util.format('%s has %d items', 'cart', 3);
util.inspect(obj, { depth: null, colors: true });
util.parseArgs(...); util.parseEnv(...); util.styleText('red', 'x');
util.types.isPromise(p); util.isDeepStrictEqual(a, b);
util.deprecate(fn, 'use newFn instead');
```

## Exercises

| Exercise | Topic |
|---|---|
| `builtins1` | `os` |
| `builtins2` | `crypto`: hashes, password hashing, UUIDs |
| `builtins3` | `URL` and `URLSearchParams` |
| `builtins4` | `Buffer` and `util` |

## Further reading

- [Node.js API index](https://nodejs.org/api/) · [crypto](https://nodejs.org/api/crypto.html) · [Buffer](https://nodejs.org/api/buffer.html)
- [OWASP password storage cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
