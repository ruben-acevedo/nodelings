// Maintainer check: every solution passes and every exercise fails as shipped.
// Copies exercises/ into .check/, overlays solutions/ and runs each file with `node --test`.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const WORK = path.join(ROOT, '.check');
const { exercises } = JSON.parse(fs.readFileSync(path.join(ROOT, 'info.json'), 'utf8'));
// Exercises that intentionally pass before the learner touches them.
const PASSES_AS_SHIPPED = new Set(['intro1']);

const run = (file, cwd) =>
  new Promise((resolve) => {
    const child = spawn(process.execPath, ['--test', '--test-force-exit', '--test-timeout=5000', file], { cwd, env: { ...process.env, NODE_NO_WARNINGS: '1' } });
    let out = '';
    child.stdout.on('data', (c) => (out += c));
    child.stderr.on('data', (c) => (out += c));
    const timer = setTimeout(() => child.kill(), 30_000);
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ ok: code === 0, out });
    });
  });

fs.rmSync(WORK, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'exercises'), path.join(WORK, 'exercises'), { recursive: true });
fs.cpSync(path.join(ROOT, 'solutions'), path.join(WORK, 'exercises'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'package.json'), path.join(WORK, 'package.json'));

const only = process.argv[2];
let failures = 0;
const results = await Promise.all(
  exercises
    .filter((ex) => !only || ex.name === only || ex.path.includes(only))
    .map(async (ex) => {
      const solutionPath = ex.path.replace(/^exercises\//, 'solutions/');
      const problems = [];
      if (!fs.existsSync(path.join(ROOT, solutionPath))) problems.push(`missing ${solutionPath}`);
      if (!fs.readFileSync(path.join(ROOT, ex.path), 'utf8').includes('// I AM NOT DONE')) problems.push('exercise has no marker');
      if (!ex.hint) problems.push('no hint');
      const solution = await run(ex.path, WORK);
      if (!solution.ok) problems.push(`solution fails:\n${solution.out}`);
      const shipped = await run(ex.path, ROOT);
      if (shipped.ok && !PASSES_AS_SHIPPED.has(ex.name)) problems.push('exercise passes as shipped');
      return { ex, problems };
    }),
);
for (const { ex, problems } of results) {
  if (problems.length === 0) console.log(`ok   ${ex.name}`);
  else {
    failures++;
    console.log(`FAIL ${ex.name}\n  ${problems.join('\n  ')}`);
  }
}
fs.rmSync(WORK, { recursive: true, force: true });
console.log(`\n${results.length - failures}/${results.length} exercises OK`);
process.exitCode = failures ? 1 : 0;
