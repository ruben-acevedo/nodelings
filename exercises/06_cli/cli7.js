// I AM NOT DONE
// Read first: docs/06-command-line-apps.md
// cli7.js
//
// Interactive prompts. `askAge` asks "Age? " until the user types a whole number,
// then returns it. Input/output are injected so the test can play the user.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import readline from 'node:readline/promises';
import { PassThrough } from 'node:stream';

async function askAge(input, output) {
  const rl = readline.createInterface({ input, output });
  const answer = await rl.question('Age? ');
  return answer;
}

test('keeps asking until the answer is valid', async () => {
  const input = new PassThrough();
  const output = new PassThrough();
  let shown = '';
  output.on('data', (c) => (shown += c));
  const answer = askAge(input, output);
  for (const line of ['ten', '', '10.5', '42']) {
    await new Promise((r) => setTimeout(r, 5));
    input.write(line + '\n');
  }
  assert.equal(await answer, 42);
  assert.equal(shown.split('Age? ').length - 1, 4);
});
