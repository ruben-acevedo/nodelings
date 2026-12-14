// cli4.js
//
// stdin, stdout and stderr. `sumLines` reads numbers (one per line) from `input`,
// writes the total to `output`, and writes a warning to `errors` for every line
// that is not a number. Streams are injected so we can test it; in a real CLI
// you would pass process.stdin, process.stdout and process.stderr.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import readline from 'node:readline';
import { PassThrough, Readable } from 'node:stream';
import { spawnSync } from 'node:child_process';

async function sumLines(input, output, errors) {
  let total = 0;
  const rl = readline.createInterface({ input });
  for await (const line of rl) {
    const n = Number(line);
    if (line.trim() === '' || Number.isNaN(n)) errors.write(`skipping "${line}"\n`);
    else total += n;
  }
  output.write(`${total}\n`);
}

const collect = (stream) => {
  let data = '';
  stream.on('data', (c) => (data += c));
  return () => data;
};

test('sum from a stream', async () => {
  const out = new PassThrough();
  const err = new PassThrough();
  const stdout = collect(out);
  const stderr = collect(err);
  await sumLines(Readable.from(['1\n2\nfoo\n', '3\n']), out, err);
  assert.equal(stdout(), '6\n');
  assert.equal(stderr(), 'skipping "foo"\n');
});

test('real process: data in via stdin, result out via stdout', () => {
  const r = spawnSync(process.execPath, ['-e', 'process.stdin.on("data", (d) => process.stdout.write(String(d).toUpperCase()))'], {
    input: 'piped text',
    encoding: 'utf8',
  });
  assert.equal(r.stdout, 'PIPED TEXT');
});
