# 6. Command Line Apps

> Roadmap: [Command Line Apps](https://roadmap.sh/nodejs) · Exercises: `exercises/06_cli`

Node.js is a great language for CLIs: fast startup, npm for distribution, and `"bin"` in package.json to install
a command. Start the file with a shebang so it can run directly:

```js
#!/usr/bin/env node
console.log('hello from my-cli');
```

## Command line arguments: `process.argv`

`process.argv` = `[pathToNode, pathToScript, ...whatTheUserTyped]`.

```js
import { parseArgs } from 'node:util';
const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  allowPositionals: true,
  options: {
    name: { type: 'string', short: 'n', default: 'world' },
    verbose: { type: 'boolean', short: 'v' },
  },
});
```

## Environment variables: `process.env`

Configuration that changes between environments (ports, URLs, secrets). Values are **always strings**.

```js
const port = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
```

```bash
PORT=8080 node server.js
```

### .env files: dotenv and `--env-file`

```bash
node --env-file=.env server.js          # built-in (Node 20.6+), --env-file-if-exists for optional
```
```js
process.loadEnvFile('.env');             // built-in, from code
import { parseEnv } from 'node:util';    // parse without touching process.env
import 'dotenv/config';                  // the classic dotenv package
```

Commit a `.env.example` with fake values, and add `.env` to `.gitignore`.

## Exiting and exit codes

Exit code `0` means success, anything else is a failure. Shells and CI systems rely on this.

```js
process.exitCode = 1;   // preferred: the process exits once pending work (writes, sockets) finishes
process.exit(1);        // immediate: pending async work is dropped
process.on('exit', (code) => { /* sync cleanup only */ });
```

Conventions: `1` general error, `2` misuse/bad arguments. An uncaught exception exits with `1`.

## stdin, stdout and stderr

| Stream | Use for |
|---|---|
| `process.stdin` | input (piped data, keyboard) |
| `process.stdout` | the program's **result** |
| `process.stderr` | logs, warnings, errors, progress |

So `mytool > result.txt` still shows errors on screen, and `cat data | mytool | sort` composes.

```js
import readline from 'node:readline';
for await (const line of readline.createInterface({ input: process.stdin })) { ... }
process.stdout.write('result\n');
console.error('warning'); // goes to stderr
```

## Building CLIs with commander

```js
import { Command } from 'commander';
const program = new Command('calc').version('1.0.0');
program
  .command('add')
  .argument('<a>').argument('<b>')
  .option('-p, --precision <digits>', 'decimal places', '0')
  .action((a, b, opts) => console.log((+a + +b).toFixed(+opts.precision)));
program.parse();   // reads process.argv; --help is generated for you
```

Alternatives: yargs, oclif, cac, citty.

## Interactive prompts: inquirer and prompts

```js
import readline from 'node:readline/promises';           // built-in
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const name = await rl.question('Name? ');
rl.close();
```

For selects, checkboxes, passwords and validation use
[@inquirer/prompts](https://www.npmjs.com/package/@inquirer/prompts) or [prompts](https://www.npmjs.com/package/prompts):

```js
import { select } from '@inquirer/prompts';
const lang = await select({ message: 'Language?', choices: [{ value: 'js' }, { value: 'ts' }] });
```

## Printing output: chalk, figlet, cli-progress

```js
import chalk from 'chalk';
console.log(chalk.green('✓ done'), chalk.bold.red('✗ failed'));

import { styleText } from 'node:util';     // built-in alternative
console.log(styleText(['bold', 'yellow'], 'warning'));

import figlet from 'figlet';               // big ASCII-art banners
console.log(figlet.textSync('nodelings'));

import cliProgress from 'cli-progress';    // progress bars
const bar = new cliProgress.SingleBar({}, cliProgress.Presets.shades_classic);
bar.start(100, 0); bar.update(50); bar.stop();
```

Colors are ANSI escape codes. Respect `NO_COLOR`/`FORCE_COLOR` and don't color output that isn't a terminal
(`process.stdout.isTTY`). chalk and `styleText` handle this for you.

## Exercises

| Exercise | Topic |
|---|---|
| `cli1` | `process.argv`, `util.parseArgs` |
| `cli2` | `process.env`, exit codes |
| `cli3` | `.env` files: `parseEnv`, dotenv, `--env-file` |
| `cli4` | stdin / stdout / stderr |
| `cli5` | commander |
| `cli6` | chalk, `util.styleText` |
| `cli7` | Interactive prompts with readline |
| `cli8` | Progress bars |
| `quiz2` | A full todo CLI |

## Further reading

- [process API](https://nodejs.org/api/process.html) · [util.parseArgs](https://nodejs.org/api/util.html#utilparseargsconfig)
- [Command line apps guide](https://nodejs.org/en/learn/command-line/run-nodejs-scripts-from-the-command-line)
- [commander](https://github.com/tj/commander.js) · [chalk](https://github.com/chalk/chalk)
