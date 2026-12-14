# 3. Error Handling

> Roadmap: [Error Handling](https://roadmap.sh/nodejs) · Exercises: `exercises/03_errors`

Errors in Node.js fall into a few families. Telling them apart tells you whether to retry, report, recover or crash.

## JavaScript errors

Built-in classes thrown by the language or your code:

| Class | When |
|---|---|
| `Error` | generic base class |
| `TypeError` | wrong type: calling `undefined()`, bad argument type |
| `RangeError` | value outside the allowed range |
| `SyntaxError` | invalid code, or `JSON.parse('{oops')` |
| `ReferenceError` | using an undeclared variable |

```js
function setVolume(level) {
  if (typeof level !== 'number') throw new TypeError('level must be a number');
  if (level < 0 || level > 10) throw new RangeError('level must be 0-10');
}
```

Always throw `Error` objects (never strings) so you get a `message`, a `name` and a `stack`.

## System errors

Errors coming from the operating system when an I/O operation fails. They carry a `code` (and often `syscall`,
`path`, `errno`):

| code | meaning |
|---|---|
| `ENOENT` | no such file or directory |
| `EACCES` / `EPERM` | permission denied |
| `EEXIST` | file already exists |
| `EISDIR` | expected a file, got a directory |
| `EADDRINUSE` | port already in use |
| `ECONNREFUSED` | nothing listening on that address |
| `ETIMEDOUT` | operation timed out |

Branch on `err.code`, never on the message text. Handle only the codes you expect and rethrow the rest.

## User-specified (custom) errors

```js
class NotFoundError extends Error {
  constructor(resource, options) {
    super(`${resource} not found`, options);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}
throw new NotFoundError('User', { cause: originalError });
```

Custom classes let callers use `instanceof` and carry extra data (status codes, fields). The standard `cause`
option keeps the original error for debugging.

## Assertion errors

`node:assert` throws `AssertionError` (`code: 'ERR_ASSERTION'`) when a check fails. Tests use it constantly, and it's
also handy for **invariants**: conditions that must hold, or something is badly wrong.

```js
import assert from 'node:assert/strict';
assert.ok(amount > 0, 'amount must be positive');
assert.deepEqual(actual, expected);
```

## Uncaught exceptions

An error that escapes every `try/catch` reaches the top of the event loop. Node prints the stack and exits with code
`1`. You can add a last-resort handler, but the process is now in an unknown state: **log and exit**, and let a
process manager (systemd, Docker, PM2, Kubernetes) restart it.

```js
process.on('uncaughtException', (err) => {
  console.error('fatal:', err);
  process.exit(1);
});
process.on('unhandledRejection', (reason) => { throw reason; }); // the default since Node 15
```

## Handling async errors

```js
// async/await: try/catch, but only if you AWAIT
try {
  const user = await fetchUser(id);
} catch (err) { ... }

// promises
fetchUser(id).then(use).catch(handle);

// callbacks: error-first convention
fs.readFile(file, (err, data) => {
  if (err) return handle(err);
  use(data);
});

// many operations: allSettled never rejects
const results = await Promise.allSettled(tasks);
```

Common bug: `return promise` inside `try` without `await` means the rejection escapes your `catch`.

## Call stack & stack trace

Each function call pushes a **frame** onto the call stack. An `Error` snapshots the stack when it's created:

```
Error: boom
    at innerMost (file:///app.js:3:9)   <- where it was created
    at middle (file:///app.js:2:20)
    at outer (file:///app.js:1:20)      <- who called whom
```

Read traces from top to bottom. `Error.stackTraceLimit` controls the depth (default 10). `Error.captureStackTrace(obj)`
adds a stack to any object. For async code, V8's *async stack traces* keep `await` callers in the trace.

## Using the debugger

See [chapter 15](15-more-debugging.md) for `node --inspect`, breakpoints and Chrome DevTools/VS Code.

## Exercises

| Exercise | Topic |
|---|---|
| `errors1` | JavaScript error types |
| `errors2` | Custom errors, `cause` |
| `errors3` | System errors and `err.code` |
| `errors4` | Assertion errors |
| `errors5` | Async errors, `Promise.allSettled` |
| `errors6` | Uncaught exceptions and exit codes |
| `errors7` | Stack traces |
| `quiz1` | Modules + npm + errors |

## Further reading

- [Errors (API docs)](https://nodejs.org/api/errors.html) · [Common system errors](https://nodejs.org/api/errors.html#common-system-errors)
- [Error `cause`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error/cause)
