#!/usr/bin/env node
// nodelings: runs the exercises in order, rustlings-style.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { styleText } from 'node:util';

const ROOT = path.join(import.meta.dirname, '..');
const MARKER = '// I AM NOT DONE';
const { exercises } = JSON.parse(fs.readFileSync(path.join(ROOT, 'info.json'), 'utf8'));
const color = (style, text) => styleText(style, text);

const MARKER_LINE = /^\s*\/\/ I AM NOT DONE\s*$/m;
const isPending = (ex) => MARKER_LINE.test(fs.readFileSync(path.join(ROOT, ex.path), 'utf8'));
const current = () => exercises.find(isPending);
const find = (name) => {
  const ex = exercises.find((e) => e.name === name);
  if (!ex) {
    console.error(color('red', `No exercise named "${name}". Run \`nodelings list\` to see them all.`));
    process.exit(1);
  }
  return ex;
};

// Runs one exercise with the built-in test runner. Resolves to { ok, output }.
function check(ex, { quiet = false } = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--test', '--test-force-exit', '--test-timeout=5000', '--test-reporter=spec', ex.path], {
      cwd: ROOT,
      env: { ...process.env, FORCE_COLOR: process.stdout.isTTY ? '1' : '0', NODE_NO_WARNINGS: '1' },
    });
    let output = '';
    const collect = (chunk) => {
      output += chunk;
      if (!quiet) process.stdout.write(chunk);
    };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    const timer = setTimeout(() => child.kill(), 30_000);
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ ok: code === 0, output });
    });
  });
}

const progress = () => {
  const done = exercises.filter((e) => !isPending(e)).length;
  const width = 40;
  const filled = Math.round((done / exercises.length) * width);
  return `Progress: [${'#'.repeat(filled)}${'-'.repeat(width - filled)}] ${done}/${exercises.length}`;
};

async function runOne(ex) {
  console.log(color('bold', `\n▶ ${ex.name}`) + color('dim', `  (${ex.path})\n`));
  const { ok } = await check(ex);
  if (!ok) {
    console.log(color('red', `\n✗ ${ex.name} is not passing yet. Edit ${ex.path} and save.`));
    console.log(color('dim', '  Stuck? Press h for a hint (or run `nodelings hint`).'));
  } else if (isPending(ex)) {
    console.log(color('green', `\n✓ ${ex.name} passes!`));
    console.log(color('yellow', `  Remove the \`${MARKER}\` line from ${ex.path} to move on.`));
  } else {
    console.log(color('green', `\n✓ ${ex.name} done!`));
  }
  return ok;
}

async function watch() {
  let running = false;
  let again = false;
  const tick = async () => {
    if (running) return void (again = true);
    running = true;
    console.clear();
    const ex = current();
    if (!ex) {
      console.log(color('green', '\n🎉 You finished every exercise in nodelings! 🎉'));
      console.log('You walked the whole roadmap.sh/nodejs path. Go build something!\n');
      process.exit(0);
    }
    await runOne(ex);
    console.log(`\n${progress()}`);
    console.log(color('dim', 'h: hint · r: re-run · l: list · q: quit'));
    running = false;
    if (again) {
      again = false;
      tick();
    }
  };
  let debounce;
  fs.watch(path.join(ROOT, 'exercises'), { recursive: true }, () => {
    clearTimeout(debounce);
    debounce = setTimeout(tick, 150);
  });
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (key) => {
      if (key === 'q' || key === '\u0003') process.exit(0);
      if (key === 'r') tick();
      if (key === 'h') console.log(color('cyan', `\nHint:\n${current()?.hint ?? ''}\n`));
      if (key === 'l') list();
    });
  }
  tick();
}

function list() {
  const cur = current();
  console.log('');
  for (const ex of exercises) {
    const state = ex === cur ? color('yellow', 'current') : isPending(ex) ? color('dim', 'pending') : color('green', 'done   ');
    console.log(`${state}  ${ex.name.padEnd(12)} ${color('dim', ex.path)}`);
  }
  console.log(`\n${progress()}\n`);
}

async function verify() {
  for (const ex of exercises) {
    const { ok, output } = await check(ex, { quiet: true });
    if (!ok || isPending(ex)) {
      if (!ok) process.stdout.write(output);
      console.log(color('red', `\n✗ ${ex.name} (${ex.path}) is not done yet.`));
      process.exitCode = 1;
      return;
    }
    console.log(color('green', `✓ ${ex.name}`));
  }
  console.log(color('green', '\nAll exercises are done!'));
}

const HELP = `nodelings — learn Node.js by fixing small programs

Usage:
  nodelings               watch mode: run the current exercise on every save
  nodelings watch         same as above
  nodelings list          list all exercises and your progress
  nodelings run [name]    run one exercise (default: the current one)
  nodelings hint [name]   show a hint (default: the current one)
  nodelings verify        run every exercise in order and stop at the first unfinished one
  nodelings help          show this message`;

const [command = 'watch', name] = process.argv.slice(2);
switch (command) {
  case 'watch':
    await watch();
    break;
  case 'list':
    list();
    break;
  case 'run': {
    const ex = name ? find(name) : current();
    if (!ex) console.log('Every exercise is done!');
    else process.exitCode = (await runOne(ex)) ? 0 : 1;
    break;
  }
  case 'hint': {
    const ex = name ? find(name) : current();
    console.log(ex ? color('cyan', ex.hint) : 'Every exercise is done!');
    break;
  }
  case 'verify':
    await verify();
    break;
  case 'help':
  case '--help':
  case '-h':
    console.log(HELP);
    break;
  default:
    console.error(`Unknown command "${command}".\n\n${HELP}`);
    process.exitCode = 1;
}
