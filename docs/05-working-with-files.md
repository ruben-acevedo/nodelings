# 5. Working with Files

> Roadmap: [Working with Files](https://roadmap.sh/nodejs) · Exercises: `exercises/05_files`

## `__dirname`, `__filename` and `process.cwd()`

| | CommonJS | ES modules |
|---|---|---|
| folder of the current file | `__dirname` | `import.meta.dirname` |
| path of the current file | `__filename` | `import.meta.filename` |
| folder the process was started from | `process.cwd()` | `process.cwd()` |

Use `__dirname`/`import.meta.dirname` to find files that ship **with your code** (templates, fixtures). Use
`process.cwd()` for paths the **user** gives you (`mytool ./input.txt`).

## The `path` module

Never concatenate paths with `+`: separators differ between Windows (`\`) and POSIX (`/`).

```js
import path from 'node:path';
path.join('a', 'b', '../c', 'd.txt');   // 'a/c/d.txt'
path.resolve('src', 'index.js');        // absolute: '/current/dir/src/index.js'
path.relative('/a/b', '/a/c/d');        // '../c/d'
path.basename('/x/y/file.txt');         // 'file.txt'
path.basename('/x/y/file.txt', '.txt'); // 'file'
path.extname('archive.tar.gz');         // '.gz'
path.dirname('/x/y/file.txt');          // '/x/y'
path.parse('/x/y/file.txt');            // { root, dir, base, name, ext }
path.format({ dir: '/x', name: 'f', ext: '.md' }); // '/x/f.md'
```

## The `fs` module

Three flavours of the same API:

```js
import fs from 'node:fs';                 // callbacks: fs.readFile(file, cb) and sync: fs.readFileSync(file)
import { readFile } from 'node:fs/promises'; // promises (prefer this)

await readFile('a.txt', 'utf8');          // string (without encoding: a Buffer)
await writeFile('a.txt', 'text');         // create/overwrite. { flag: 'wx' } = fail if it exists
await appendFile('log.txt', 'line\n');
await mkdir('a/b/c', { recursive: true });
await readdir('dir', { withFileTypes: true }); // Dirent: .name, .isFile(), .isDirectory()
await stat('a.txt');                      // size, mtime, isFile()...
await rename('old', 'new');
await rm('dir', { recursive: true, force: true });
await copyFile('a', 'b');  await cp('srcDir', 'destDir', { recursive: true });
await mkdtemp(path.join(os.tmpdir(), 'app-')); // unique temp folder
```

Sync versions (`readFileSync`) block the event loop. They're fine in CLIs and at startup, but never inside a
server's request handler. For big files use [streams](14-streams.md).

## glob and globby

Glob patterns select files by shape: `*` (any name in one folder), `**` (any depth), `?` (one char),
`{a,b}` (alternatives), `!pattern` (exclude).

```js
import { glob } from 'node:fs/promises';       // built-in
for await (const file of glob('src/**/*.{js,ts}')) console.log(file);
```

The [`glob`](https://www.npmjs.com/package/glob) and [`globby`](https://www.npmjs.com/package/globby) packages
add extras (`.gitignore` support, multiple patterns, negation): `await globby(['src/**/*.js', '!**/*.test.js'])`.

## fs-extra

A drop-in superset of `fs` with helpers for common chores:

```js
import fse from 'fs-extra';
await fse.outputJson('deep/new/dir/config.json', data); // creates folders
await fse.readJson('config.json');
await fse.copy('src', 'dist');                          // whole trees
await fse.ensureDir('logs');
await fse.emptyDir('tmp');
await fse.move('a', 'b');
await fse.pathExists('x');
```

Many of these now exist in core (`fs.cp`, `mkdir({ recursive })`), so check before adding the dependency.

## Watching files: fs.watch and chokidar

```js
import { watch } from 'node:fs/promises';
for await (const { eventType, filename } of watch('src', { recursive: true })) {
  console.log(eventType, filename);
}
```

`fs.watch` behaves slightly differently on each OS (duplicate events, editors that save via rename...).
[chokidar](https://www.npmjs.com/package/chokidar) smooths that over and is what most tools (webpack, Vite,
nodemon) build on:

```js
import chokidar from 'chokidar';
chokidar.watch('src').on('change', (file) => rebuild(file));
```

## Exercises

| Exercise | Topic |
|---|---|
| `files1` | `__dirname`, `__filename`, `process.cwd()` |
| `files2` | `path` module |
| `files3` | Reading and writing files with `fs/promises` |
| `files4` | Directories: mkdir, readdir, stat, rm |
| `files5` | Glob patterns |
| `files6` | fs-extra |
| `files7` | Watching files |

## Further reading

- [File system API](https://nodejs.org/api/fs.html) · [Path API](https://nodejs.org/api/path.html)
- [Working with folders](https://nodejs.org/en/learn/manipulating-files/working-with-folders-in-nodejs)
