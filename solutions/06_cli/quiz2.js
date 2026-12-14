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

async function load(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

export async function main(args, { file, out, err }) {
  const { positionals } = parseArgs({ args, allowPositionals: true });
  const [command, ...rest] = positionals;
  const todos = await load(file);
  if (command === 'add' && rest.length > 0) {
    const id = todos.length + 1;
    todos.push({ id, text: rest.join(' '), done: false });
    await writeFile(file, JSON.stringify(todos));
    out(`added #${id}`);
    return 0;
  }
  if (command === 'list') {
    if (todos.length === 0) out('nothing to do');
    for (const t of todos) out(`${t.done ? '[x] ' : ''}#${t.id} ${t.text}`);
    return 0;
  }
  if (command === 'done') {
    const todo = todos.find((t) => t.id === Number(rest[0]));
    if (todo) {
      todo.done = true;
      await writeFile(file, JSON.stringify(todos));
      out(`completed #${todo.id}`);
      return 0;
    }
  }
  err(USAGE);
  return 1;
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
