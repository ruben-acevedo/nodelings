// I AM NOT DONE
// Read first: docs/06-command-line-apps.md
// quiz2.js
//
// Quiz 2: async + files + CLI. Write the `main` function of a todo CLI.
//   todo add <text...>   -> appends a todo, prints `added #<id>`
//   todo list            -> prints `#<id> <text>` per todo (`[x]` prefix if done), or `nothing to do`
//   todo done <id>       -> marks it done, prints `completed #<id>`
//   anything else        -> prints usage to stderr, returns 1
// Todos are stored as JSON in `file` ({ id, text, done }). Ids start at 1.
// `main` returns the exit code. `out` and `err` are functions that print a line.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { tmpdir } from 'node:os';
import path from 'node:path';

const USAGE = 'usage: todo <add|list|done> [args]';

export async function main(args, { file, out, err }) {
  return 0;
}

test('todo CLI', async () => {
  const file = path.join(await mkdtemp(path.join(tmpdir(), 'nodelings-')), 'todos.json');
  const lines = [];
  const errors = [];
  const run = (...args) => main(args, { file, out: (l) => lines.push(l), err: (l) => errors.push(l) });

  assert.equal(await run('list'), 0);
  assert.equal(await run('add', 'learn', 'streams'), 0);
  assert.equal(await run('add', 'learn', 'workers'), 0);
  assert.equal(await run('done', '1'), 0);
  assert.equal(await run('list'), 0);
  assert.deepEqual(lines, [
    'nothing to do',
    'added #1',
    'added #2',
    'completed #1',
    '[x] #1 learn streams',
    '#2 learn workers',
  ]);
  assert.deepEqual(JSON.parse(await readFile(file, 'utf8'))[1], { id: 2, text: 'learn workers', done: false });

  assert.equal(await run('fly'), 1);
  assert.equal(await run('done', '99'), 1);
  assert.deepEqual(errors, [USAGE, USAGE]);
});
