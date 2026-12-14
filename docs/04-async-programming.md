# 4. Async Programming

> Roadmap: [Async Programming](https://roadmap.sh/nodejs) · Exercises: `exercises/04_async`

Node.js runs your JavaScript on **one thread**. To stay responsive it never waits: slow work is started, and a
callback runs when it's done. This chapter covers the tools for writing that kind of code, and the event loop that
runs it all.

## Callbacks

The original style. Node's convention is **error-first**: the first argument is an error (or `null`).

```js
fs.readFile('config.json', 'utf8', (err, text) => {
  if (err) return console.error(err);
  console.log(text);
});
```

Nesting many callbacks leads to "callback hell". Promises fix that.

## Promises

A promise represents a value that will exist later: *pending → fulfilled | rejected*.

```js
const p = new Promise((resolve, reject) => {
  legacyApi((err, value) => (err ? reject(err) : resolve(value)));
});

p.then((v) => ...).catch((err) => ...).finally(() => ...);

import { promisify } from 'node:util';
const readFileAsync = promisify(fs.readFile); // for any error-first API
// most core modules already have promise versions: 'node:fs/promises', 'node:timers/promises', ...
```

| Combinator | Resolves when | Rejects when |
|---|---|---|
| `Promise.all` | all fulfil (array of values) | the first rejects |
| `Promise.allSettled` | all settle (array of `{status, value/reason}`) | never |
| `Promise.race` | the first settles | the first settles with an error |
| `Promise.any` | the first fulfils | all reject (`AggregateError`) |

## async/await

Syntax on top of promises: `async` functions return promises, `await` pauses the function (not the thread) until a
promise settles.

```js
async function load(ids) {
  // sequential: total time = sum
  for (const id of ids) await loadItem(id);
  // concurrent: total time = max
  return Promise.all(ids.map(loadItem));
}
```

Top-level `await` works in ES modules.

## Timers: setTimeout, setInterval, setImmediate, process.nextTick

```js
const t = setTimeout(fn, 1000);   clearTimeout(t);   // once, after ≥ 1000 ms
const i = setInterval(fn, 1000);  clearInterval(i);  // repeatedly
setImmediate(fn);                 // after the current I/O phase (the "check" phase)
process.nextTick(fn);             // right after the current operation, before promises*
queueMicrotask(fn);               // promise microtask queue

import { setTimeout as sleep } from 'node:timers/promises';
await sleep(100);
```

`timer.unref()` lets the process exit even if the timer is still pending.

## The event loop

```
   ┌──────────────────────────┐
┌─>│         timers           │  setTimeout / setInterval callbacks
│  ├──────────────────────────┤
│  │     pending callbacks    │  some system I/O callbacks
│  ├──────────────────────────┤
│  │       idle, prepare      │  internal
│  ├──────────────────────────┤
│  │          poll            │  wait for and run I/O callbacks
│  ├──────────────────────────┤
│  │          check           │  setImmediate callbacks
│  ├──────────────────────────┤
└──┤      close callbacks     │  socket.on('close')
   └──────────────────────────┘
   between every callback: process.nextTick queue, then the promise microtask queue
```

Rules of thumb:

1. Synchronous code always runs to completion first.
2. Then `process.nextTick` callbacks, then promise callbacks (microtasks). (*Inside code that is already running
   as a microtask, such as an `async` function or the top level of an ES module, the promise queue drains first.*)
3. Then the loop phases: timers → poll (I/O) → check (`setImmediate`) → ...
4. Inside an I/O callback, `setImmediate` always fires before `setTimeout(fn, 0)`.
5. **Never block the loop** with long synchronous work. Every other request waits.

## Event Emitter

`EventEmitter` is the publish/subscribe building block behind streams, HTTP servers and sockets.

```js
import { EventEmitter, once, on } from 'node:events';

class Order extends EventEmitter {
  pay() { this.emit('paid', this.total); }
}
const order = new Order();
order.on('paid', (total) => ...);     // every time
order.once('paid', (total) => ...);   // first time only
order.off('paid', handler);           // remove

const [total] = await once(order, 'paid');             // event -> promise
for await (const [value] of on(sensor, 'reading')) {}  // events -> async iterator
```

Emitting `'error'` without an `'error'` listener **throws**. Always listen for errors on emitters you own.

## Exercises

| Exercise | Topic |
|---|---|
| `async1` | Error-first callbacks |
| `async2` | Promises and `util.promisify` |
| `async3` | `Promise.all/race/any`, timeouts |
| `async4` | async/await: sequential vs concurrent |
| `async5` | `setTimeout`, `setInterval`, debounce |
| `async6` | Event loop order: nextTick, promises, timers, setImmediate |
| `async7` | EventEmitter |
| `async8` | `events.once` / `events.on` |

## Further reading

- [The Node.js event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Don't block the event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- [Events API](https://nodejs.org/api/events.html) · [Timers API](https://nodejs.org/api/timers.html)
