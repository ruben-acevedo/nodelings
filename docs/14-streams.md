# 14. Streams

> Roadmap: [Streams](https://roadmap.sh/nodejs) · Exercises: `exercises/14_streams`

A stream processes data **piece by piece** (chunks) instead of loading it all into memory. You can serve a
10 GB file with a few KB of RAM, and start processing before the data has finished arriving. HTTP requests and
responses, `process.stdin/stdout`, files, sockets, zlib and crypto are all streams.

## The four types

| Type | Example | You... |
|---|---|---|
| **Readable** | `fs.createReadStream`, `req`, `process.stdin` | read from it |
| **Writable** | `fs.createWriteStream`, `res`, `process.stdout` | write to it |
| **Duplex** | TCP socket | both, independently |
| **Transform** | `zlib.createGzip()`, `crypto.createHash()` | write in, read transformed data out |

## Reading

```js
import { createReadStream } from 'node:fs';
import { Readable } from 'node:stream';

for await (const chunk of createReadStream('big.log', { highWaterMark: 64 * 1024 })) { ... } // Buffers
for await (const n of Readable.from([1, 2, 3])) { ... }  // any iterable/generator -> stream
```

## Transforming and piping

```js
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import zlib from 'node:zlib';

const upper = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

await pipeline(
  createReadStream('in.txt'),
  upper,
  zlib.createGzip(),
  createWriteStream('out.txt.gz'),
);
```

Prefer `pipeline` over `.pipe()`: it forwards errors, destroys every stream on failure, and returns a promise.

## Backpressure

When the writer is slower than the reader, data piles up in memory. `writable.write()` returns `false` when its
buffer is full. You should then wait for the `'drain'` event before writing more. `pipeline`, `.pipe()` and
`for await` handle this for you, which is another reason to use them.

```js
if (!out.write(chunk)) await once(out, 'drain');
```

## Object mode and Web Streams

Streams can carry JS objects instead of bytes (`{ objectMode: true }`, `Readable.from` does it automatically).
Node also implements the standard **Web Streams** (`ReadableStream`, used by `fetch`). Convert with
`Readable.fromWeb()` / `Readable.toWeb()`.

## Exercises

| Exercise | Topic |
|---|---|
| `streams1` | Readable streams and async iteration |
| `streams2` | Transform streams and `pipeline` |
| `streams3` | Gzip files with streams |

## Further reading

- [Stream API](https://nodejs.org/api/stream.html) · [Backpressuring in streams](https://nodejs.org/en/learn/modules/backpressuring-in-streams)
