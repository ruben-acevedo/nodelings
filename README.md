<p align="center">
  <img src="assets/banner.svg" alt="nodelings: learn Node.js by fixing small programs" width="100%">
</p>

<p align="center">
  <b>Small exercises to get you used to reading and writing Node.js code.</b><br>
  81 exercises · 17 chapters · the full <a href="https://roadmap.sh/nodejs">roadmap.sh/nodejs</a> path, from "what is Node.js?" to streams, threads and debugging.
</p>

---

**nodelings** is a hands-on Node.js course inspired by [rustlings](https://github.com/rust-lang/rustlings).
Every exercise is a small, broken Node.js program with tests. You read it, fix it, watch the tests go green, and
move on to the next one. Each chapter of the [docs](docs/README.md) explains its section of the roadmap before you
practise it.

## Requirements

- **Node.js 22.13 or newer** (an even-numbered LTS release, such as 24, is recommended). Check with `node --version`.
- npm (comes with Node.js)
- A code editor (VS Code, WebStorm, Neovim, ...)
- git

No database, Docker or API key needed. Everything runs locally and offline after `npm install`.

## Getting started

```bash
git clone https://github.com/ruben-acevedo/nodelings.git
cd nodelings
npm install
npm start          # or: npx nodelings
```

nodelings starts in **watch mode**: it runs the current exercise, shows you the test output and re-runs it
every time you save a file.

1. Open the file it points to (for example `exercises/00_intro/intro1.js`).
2. Read the chapter linked on the second line of the file (`// Read first: docs/...`).
3. Fix the code until the tests pass.
4. Delete the `// I AM NOT DONE` line at the top of the file to move on.

## Commands

| Command | What it does |
|---|---|
| `npx nodelings` | Watch mode (default). Keys: `h` hint · `r` re-run · `l` list · `q` quit |
| `npx nodelings list` | All exercises and your progress |
| `npx nodelings run [name]` | Run one exercise (default: the current one) |
| `npx nodelings hint [name]` | Show a hint (default: the current one) |
| `npx nodelings verify` | Run all exercises in order, stop at the first unfinished one |
| `npx nodelings help` | Help |

Want to start an exercise over? `git checkout -- exercises/<chapter>/<file>`.

## Course map

| # | Chapter | Exercises |
|---|---|---|
| 0 | [Introduction](docs/00-introduction.md): what Node.js is, Node vs browser, running code | `intro1-3` |
| 1 | [Modules](docs/01-modules.md): CommonJS, ES modules, interop, `global` | `modules1-6` |
| 2 | [npm](docs/02-npm.md): semver, package.json, npx, scripts, workspaces | `npm1-4` |
| 3 | [Error Handling](docs/03-error-handling.md): error types, system errors, async errors, stack traces | `errors1-7`, `quiz1` |
| 4 | [Async Programming](docs/04-async-programming.md): callbacks, promises, async/await, timers, event loop, EventEmitter | `async1-8` |
| 5 | [Working with Files](docs/05-working-with-files.md): path, fs, glob, fs-extra, watching | `files1-7` |
| 6 | [Command Line Apps](docs/06-command-line-apps.md): argv, env, .env, stdio, commander, chalk, prompts | `cli1-8`, `quiz2` |
| 7 | [Building & Consuming APIs](docs/07-building-and-consuming-apis.md): http, fetch, Express, Fastify, Hono, JWT | `apis1-8` |
| 8 | [Keep App Running](docs/08-keep-app-running.md): PM2, nodemon, `--watch` | `running1` |
| 9 | [Template Engines](docs/09-template-engines.md): EJS, Pug, Marko | `templates1-3` |
| 10 | [Working with Databases](docs/10-working-with-databases.md): SQL drivers, injection, transactions, ORMs, MongoDB | `db1-4`, `quiz3` |
| 11 | [Testing](docs/11-testing.md): node:test, mocks, Jest, Vitest, Playwright, Cypress | `testing1-3` |
| 12 | [Logging](docs/12-logging.md): structured logs, winston, morgan | `logging1-3` |
| 13 | [Threads](docs/13-threads.md): child processes, worker threads, cluster | `threads1-3` |
| 14 | [Streams](docs/14-streams.md): readable, transform, pipeline, backpressure | `streams1-3` |
| 15 | [More Debugging](docs/15-more-debugging.md): `--inspect`, GC, memory leaks, APM | `debugging1-3` |
| 16 | [Common Built-in Modules](docs/16-common-built-in-modules.md): os, crypto, URL, Buffer, util | `builtins1-4` |

The quizzes combine several chapters into one bigger program: a config loader, a todo CLI, and a REST API backed by
SQLite.

## How it works

- Exercises live in `exercises/`, in roadmap order. Their order, paths and hints are listed in `info.json`.
- Each exercise is a test file for Node's built-in test runner (`node --test`), so the tests are the spec.
- An exercise counts as done when its tests pass **and** its `// I AM NOT DONE` line is gone.
- Reference solutions live in `solutions/`. Try hard before you peek. Struggling is where the learning happens.

## Contributing

Found a bug, a confusing hint, or want to add an exercise? Issues and pull requests are welcome.

To add an exercise:

1. Create `exercises/<chapter>/<name>.js` starting with `// I AM NOT DONE` and `// Read first: docs/<chapter>.md`,
   with tests that fail as shipped.
2. Add the solved version at `solutions/<chapter>/<name>.js`.
3. Add an entry (name, path, hint) to `info.json` in the right position.
4. Run `npm run check:course`. It checks that every solution passes and every exercise fails as shipped.

## Credits

- Methodology inspired by [rustlings](https://github.com/rust-lang/rustlings).
- Curriculum follows the [Node.js Developer Roadmap](https://roadmap.sh/nodejs) by roadmap.sh.
- Node.js is a trademark of the OpenJS Foundation. This project is not affiliated with it.

## License

[MIT](LICENSE)
