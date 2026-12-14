# nodelings documentation

The course follows the [roadmap.sh/nodejs](https://roadmap.sh/nodejs) path from start to finish. Read a chapter,
then do its exercises with `nodelings`. Each chapter links to its exercises, and every exercise header links back
to its chapter.

| # | Chapter | Roadmap topics | Exercises |
|---|---|---|---|
| 0 | [Introduction](00-introduction.md) | What is Node.js, why use it, history, Node.js vs browser, running code | 3 |
| 1 | [Modules](01-modules.md) | CommonJS, ESM, creating & importing, `global` | 6 |
| 2 | [npm](02-npm.md) | npx, local/global installation, updating packages, running scripts, workspaces, creating packages, semantic versioning | 4 |
| 3 | [Error Handling](03-error-handling.md) | JavaScript, system, user-specified and assertion errors, uncaught exceptions, async errors, call stack & stack trace | 7 + quiz |
| 4 | [Async Programming](04-async-programming.md) | Promises, async/await, callbacks, setTimeout, setInterval, setImmediate, process.nextTick, EventEmitter, event loop | 8 |
| 5 | [Working with Files](05-working-with-files.md) | `__dirname`, `__filename`, `process.cwd`, path, fs, glob, globby, fs-extra, chokidar | 7 |
| 6 | [Command Line Apps](06-command-line-apps.md) | exit codes, process.env, dotenv, stdin, argv, commander, inquirer/prompts, stdout/stderr, chalk, figlet, cli-progress | 8 + quiz |
| 7 | [Building & Consuming APIs](07-building-and-consuming-apis.md) | http, Express, Fastify, NestJS, Hono, fetch, axios, ky, got, jsonwebtoken, Passport.js | 8 |
| 8 | [Keep App Running](08-keep-app-running.md) | PM2, nodemon, `--watch` | 1 |
| 9 | [Template Engines](09-template-engines.md) | EJS, Pug, Marko | 3 |
| 10 | [Working with Databases](10-working-with-databases.md) | Native drivers, Knex, Prisma, Drizzle, Sequelize, TypeORM, Mongoose | 4 + quiz |
| 11 | [Testing](11-testing.md) | node:test, Jest, Vitest, Cypress, Playwright | 3 |
| 12 | [Logging](12-logging.md) | Winston, Morgan | 3 |
| 13 | [Threads](13-threads.md) | Child process, cluster, worker threads | 3 |
| 14 | [Streams](14-streams.md) | Readable, writable, transform, pipeline, backpressure | 3 |
| 15 | [More Debugging](15-more-debugging.md) | `node --inspect`, garbage collection, memory leaks, APM | 3 |
| 16 | [Common Built-in Modules](16-common-built-in-modules.md) | os, crypto, url, Buffer, util | 4 |

## Docs-only topics

A few roadmap topics need external services, a browser or a long-running daemon, which an offline exercise can't
check. They're fully covered in the docs, and the exercises teach the same idea with something that runs locally:

| Topic | Practised in the exercises through |
|---|---|
| NestJS, Passport.js | Express/Fastify/Hono + JWT middleware (`apis4`–`apis8`) |
| axios, ky, got | built-in `fetch` (`apis3`) |
| Prisma, Drizzle, Knex, Sequelize, TypeORM, Mongoose | `node:sqlite` + a mini repository (`db1`–`db4`) |
| Jest, Vitest, Cypress, Playwright | `node:test` (`testing1`–`testing3`) |
| Marko | EJS and Pug (`templates1`–`templates3`) |
| inquirer, prompts, figlet, cli-progress, chokidar, globby | their built-in equivalents (`cli7`, `cli8`, `files5`, `files7`) |
| PM2 | `cluster` (`threads3`) and `--watch` (`running1`) |
