# 8. Keep App Running

> Roadmap: [Keep app running](https://roadmap.sh/nodejs) · Exercises: `exercises/08_keep_running`

Two different jobs share this name:

- **In production**, keep the app alive: restart it when it crashes, run one copy per CPU core, survive reboots.
- **In development**, monitor changes: restart it every time you save a file.

## In production: PM2

[PM2](https://pm2.keymetrics.io/) is a process manager for Node.js apps.

```bash
npm install -g pm2
pm2 start server.js --name api -i max   # cluster mode: one process per CPU core
pm2 list                                # status, CPU, memory, restarts
pm2 logs api                            # tail logs
pm2 reload api                          # zero-downtime restart
pm2 startup && pm2 save                 # restart your apps after a reboot
```

```js
// ecosystem.config.cjs
module.exports = {
  apps: [{ name: 'api', script: 'server.js', instances: 'max', exec_mode: 'cluster', env: { NODE_ENV: 'production' } }],
};
```

In containers you usually let the orchestrator (Docker restart policies, Kubernetes, systemd) do the restarting
instead, and run plain `node server.js`. Either way, the rule from [chapter 3](03-error-handling.md) holds: on an
uncaught exception, crash and let the supervisor restart you.

## In development: monitor changes

### `node --watch` (built-in)

```bash
node --watch server.js                       # restarts when server.js or anything it imports changes
node --watch-path=./src --watch-path=./config server.js
node --watch --env-file=.env server.js
```

```json
{ "scripts": { "dev": "node --watch server.js" } }
```

No dependency needed. This is the default choice today.

### nodemon

The classic npm package that did this before Node had `--watch`. It's still useful for its configuration: watch
non-JS files, ignore paths, run any command (not only Node).

```bash
npm install -D nodemon
npx nodemon server.js
```

```json
// nodemon.json
{
  "watch": ["src"],
  "ext": "js,json",
  "ignore": ["src/**/*.test.js"],
  "exec": "node server.js"
}
```

## Exercises

| Exercise | Topic |
|---|---|
| `running1` | `node --watch`, nodemon scripts and config (PM2 is covered in the docs only: it needs a long-running daemon) |

## Further reading

- [`--watch` CLI flag](https://nodejs.org/api/cli.html#--watch) · [nodemon](https://nodemon.io/) · [PM2 quick start](https://pm2.keymetrics.io/docs/usage/quick-start/)
