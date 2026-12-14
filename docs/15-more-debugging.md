# 15. More Debugging

> Roadmap: [More Debugging](https://roadmap.sh/nodejs) · Exercises: `exercises/15_debugging`

## Using the debugger: `node --inspect`

```bash
node --inspect app.js         # start with the inspector on 127.0.0.1:9229
node --inspect-brk app.js     # ...and pause before the first line
node --inspect-brk --test x.test.js   # debug a test
node inspect app.js           # built-in terminal debugger (cont, next, step, repl)
```

Then attach a client:

- **Chrome**: open `chrome://inspect` → "Open dedicated DevTools for Node".
- **VS Code**: "JavaScript Debug Terminal", or a `launch.json` with `"type": "node"`. Run anything and breakpoints
  just work.

Put a `debugger;` statement in your code to pause there when a debugger is attached. You can inspect variables,
step through code, view the call stack, and evaluate expressions in the console.

⚠️ Never expose the inspector port publicly. It allows arbitrary code execution.

## Garbage collection

V8 frees memory automatically by finding objects that nothing **reachable** points to any more. The heap is
generational: most objects die young and are collected cheaply in the *young generation* (scavenge), while survivors
move to the *old generation* (mark-sweep-compact, rarer and slower). GC pauses show up as latency spikes.

```bash
node --trace-gc app.js                 # print every GC
node --max-old-space-size=4096 app.js  # raise the heap limit (MB)
```

## Memory leaks

A leak is memory that's still referenced but no longer needed, so the GC can't free it. Common culprits:

- **Unbounded caches/maps/arrays** that only grow. Add a max size or TTL (LRU caches), or use `WeakMap`.
- **Event listeners** added repeatedly and never removed (Node warns: `MaxListenersExceededWarning`).
- **Closures and timers** (`setInterval`) that keep big objects alive.
- **Global variables** accumulating data.

How to find them:

1. Watch `process.memoryUsage().heapUsed` over time. A sawtooth is healthy, an ever-rising floor is a leak.
2. Take **heap snapshots** (DevTools Memory tab, or `v8.writeHeapSnapshot()`) before and after a load test, and
   compare which objects grew.
3. Use `node --heap-prof` / `--cpu-prof`, or tools like [clinic.js](https://clinicjs.org/).

## Using APM

**Application Performance Monitoring** tools measure your app in production: request latency, throughput, error
rates, slow database queries, traces across services, memory and event loop lag.

- Vendor agents: Datadog, New Relic, Dynatrace, Elastic APM, Sentry.
- The open standard: [OpenTelemetry](https://opentelemetry.io/docs/languages/js/) (auto-instruments http, Express,
  pg, etc., and exports to any backend).

They're built on primitives you can use directly:

```js
performance.mark('start'); await work(); performance.mark('end');
performance.measure('work', 'start', 'end').duration;   // ms
import { monitorEventLoopDelay } from 'node:perf_hooks'; // event loop lag
import diagnostics_channel from 'node:diagnostics_channel'; // hooks libraries publish to
```

## Exercises

| Exercise | Topic |
|---|---|
| `debugging1` | `--inspect`, `--inspect-brk`, `debugger`, `node inspect` |
| `debugging2` | Fixing memory leaks (caches and listeners) |
| `debugging3` | Measuring performance with `perf_hooks` (APM basics) |

## Further reading

- [Debugging Node.js](https://nodejs.org/en/learn/getting-started/debugging) · [Diagnostics guides](https://nodejs.org/en/learn/diagnostics/memory)
- [V8 garbage collection (Orinoco)](https://v8.dev/blog/trash-talk) · [perf_hooks](https://nodejs.org/api/perf_hooks.html)
