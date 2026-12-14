# 13. Threads

> Roadmap: [Threads](https://roadmap.sh/nodejs) · Exercises: `exercises/13_threads`

Your JavaScript runs on one thread, which is perfect for I/O. For **CPU-heavy work**, or to use **all your cores**,
Node.js gives you three tools.

| | Runs | Memory | Use for |
|---|---|---|---|
| `child_process` | any program, in a new process | separate | shell commands, other languages, isolation |
| `cluster` | copies of your server, one per core | separate | scaling an HTTP server across cores |
| `worker_threads` | JavaScript in threads of the same process | shared possible (`SharedArrayBuffer`) | CPU-heavy JS: parsing, image processing, crypto |

## Child processes

```js
import { execFile, spawn, fork, exec } from 'node:child_process';
import { promisify } from 'node:util';

const { stdout } = await promisify(execFile)('git', ['status', '--short']); // buffered output
const child = spawn('ffmpeg', ['-i', 'in.mp4', 'out.webm']);                // streamed output
child.stdout.on('data', (chunk) => ...);
child.on('close', (code) => ...);

const worker = fork('./job.js');                     // Node script + IPC channel
worker.send({ task: 'resize' });
worker.on('message', (result) => ...);
```

⚠️ `exec(string)` runs through a shell. **Never put user input in it** (command injection). Prefer `execFile`/`spawn`
with an arguments array.

## Cluster

```js
import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';
import http from 'node:http';

if (cluster.isPrimary) {
  for (let i = 0; i < availableParallelism(); i++) cluster.fork();
  cluster.on('exit', () => cluster.fork());   // replace crashed workers
} else {
  http.createServer((req, res) => res.end(`handled by ${process.pid}\n`)).listen(3000); // the port is shared
}
```

In practice PM2 (`pm2 start server.js -i max`, see [chapter 8](08-keep-app-running.md)) or your container
orchestrator often does this for you.

## Worker threads

```js
// main.js
import { Worker } from 'node:worker_threads';
import { once } from 'node:events';
const worker = new Worker(new URL('./fib-worker.js', import.meta.url), { workerData: 40 });
const [result] = await once(worker, 'message');

// fib-worker.js
import { parentPort, workerData } from 'node:worker_threads';
const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));
parentPort.postMessage(fib(workerData));
```

Starting a worker costs a few milliseconds and some memory, so for many small tasks keep a **pool** of workers
(e.g. [piscina](https://github.com/piscinajs/piscina)).

## Exercises

| Exercise | Topic |
|---|---|
| `threads1` | `execFile` and `spawn` |
| `threads2` | Worker threads |
| `threads3` | Cluster |

## Further reading

- [child_process](https://nodejs.org/api/child_process.html) · [cluster](https://nodejs.org/api/cluster.html) · [worker_threads](https://nodejs.org/api/worker_threads.html)
