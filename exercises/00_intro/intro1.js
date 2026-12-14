// I AM NOT DONE
// Read first: docs/00-introduction.md
// intro1.js
//
// Welcome to nodelings! 🐢
//
// Every exercise is a small Node.js file with tests at the bottom. Your job is to
// make the tests pass. When they pass, delete the `// I AM NOT DONE` comment at the
// top of the file and nodelings will take you to the next exercise.
//
// This first one already passes. Read it, delete the marker, and you're done.
//
// Useful commands:
//   nodelings          -> watch mode (re-runs the current exercise on every save)
//   nodelings hint     -> hint for the current exercise (or press `h` in watch mode)
//   nodelings list     -> see every exercise and your progress
//
// The second line of every exercise points to the chapter of the docs it belongs to.
// Read the chapter first, then solve its exercises.

import { test } from 'node:test';
import assert from 'node:assert/strict';

test('hello, Node.js', () => {
  console.log('Hello from Node.js', process.version);
  assert.ok(true);
});
