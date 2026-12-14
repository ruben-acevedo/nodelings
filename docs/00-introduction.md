# 0. Introduction to Node.js

> Roadmap: [Introduction to Node.js](https://roadmap.sh/nodejs) · Exercises: `exercises/00_intro`

## What is Node.js?

Node.js is a **JavaScript runtime**: it takes Google's V8 engine (the one inside Chrome) out of the browser
and adds APIs for the things a server or a command line tool needs, such as files, network sockets, processes and
cryptography. Node.js is not a language or a framework. Like Python or Ruby, it's a program that runs your code:

```bash
node app.js
```

Under the hood Node.js is **single-threaded and event-driven**. Slow operations (disk, network, timers) are handed
to the operating system or to a small thread pool (libuv). When they finish, their callbacks are queued and run by the
**event loop** (see [chapter 4](04-async-programming.md)). So one Node.js process can handle thousands of concurrent
connections without creating a thread per request.

## Why use Node.js?

- **One language everywhere**: the same JavaScript/TypeScript on the frontend, backend, build tools and CLIs.
- **Great at I/O**: APIs, real-time apps (chat, games, dashboards), proxies, streaming.
- **npm**: the largest package registry in the world.
- **Fast startup and a small footprint**: a good fit for microservices, serverless functions and CLIs.
- **Not ideal for**: long CPU-bound computations on the main thread (video encoding, heavy math). Offload those to
  [worker threads](13-threads.md) or another service.

## History of Node.js

| Year | Milestone |
|------|-----------|
| 2009 | Ryan Dahl presents Node.js at JSConf EU, built on V8 and libuv |
| 2010 | npm is released |
| 2014 | io.js fork over governance; merged back in 2015 under the Node.js Foundation |
| 2015 | Node.js 4: ES6 support, the LTS release schedule starts |
| 2017 | Node.js 8: `async`/`await` |
| 2019 | OpenJS Foundation (merger of the Node.js and JS Foundations) |
| 2020 | ES Modules stable (Node.js 14), Deno announced by Ryan Dahl |
| 2023 | Built-in test runner stable, `--watch`, `fetch` stable (Node.js 18-20) |
| 2024+ | Built-in SQLite, `--env-file`, `require(esm)`, TypeScript type stripping |

Even-numbered versions become **LTS (Long Term Support)**. Use an LTS version in production.

## Node.js vs browser

| | Browser | Node.js |
|---|---|---|
| Global object | `window` (also `globalThis`) | `global` (also `globalThis`) |
| DOM (`document`) | ✅ | ❌ |
| Files, processes, sockets | ❌ (sandboxed) | ✅ (`fs`, `child_process`, `net`) |
| Modules | ESM | ESM **and** CommonJS |
| You control the version | ❌ (users pick the browser) | ✅ |
| Shared web APIs | `fetch`, `URL`, `setTimeout`, `TextEncoder`, `AbortController`, `crypto.subtle`... | same |

## Running Node.js code

```bash
node app.js            # run a file
node                   # interactive REPL (.help, .exit)
node -e "console.log(1 + 1)"   # evaluate a string
node -p "1 + 1"        # evaluate and print the result
node --version         # which version am I running?
```

Use a version manager (`nvm`, `fnm`, `volta`) to install and switch versions per project.

## Exercises

| Exercise | Topic |
|---|---|
| `intro1` | How nodelings works |
| `intro2` | Node.js vs browser globals, `process.versions` |
| `intro3` | Running code: `-e`, `-p`, `--version` |

## Further reading

- [Introduction to Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
- [Differences between Node.js and the browser](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser)
- [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
