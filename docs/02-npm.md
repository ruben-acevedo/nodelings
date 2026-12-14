# 2. npm

> Roadmap: [npm](https://roadmap.sh/nodejs) · Exercises: `exercises/02_npm`

npm is three things: the **registry** of packages, the **CLI** that ships with Node.js, and the
**package.json** format that describes a project.

## package.json

```json
{
  "name": "my-package",
  "version": "1.0.0",
  "type": "module",
  "main": "index.js",
  "exports": { ".": "./index.js" },
  "bin": { "my-cli": "./cli.js" },
  "scripts": { "start": "node index.js", "test": "node --test", "dev": "node --watch index.js" },
  "dependencies": { "express": "^5.1.0" },
  "devDependencies": { "vitest": "^3.0.0" },
  "engines": { "node": ">=22" }
}
```

- `dependencies`: needed at runtime. `devDependencies`: only for development (tests, linters, bundlers).
- `npm init -y` creates a package.json.
- `package-lock.json` pins the **exact** versions installed. Commit it.

## Local vs global installation

```bash
npm install express          # local: ./node_modules + saved to dependencies   (npm i express)
npm install -D vitest        # local dev dependency
npm install -g typescript    # global: a CLI available everywhere
npm uninstall express
```

Prefer local installs, even for CLIs, so every contributor gets the same version. Run local binaries with `npx`
or from `scripts`.

## npx

`npx <command>` runs a package's binary: the local one from `node_modules/.bin`, or downloads it temporarily.

```bash
npx create-vite my-app
npx eslint .
```

## Running scripts

```bash
npm run build        # any script in "scripts"
npm test             # shortcut for "test"
npm start            # shortcut for "start"
npm run dev -- --port 4000   # pass extra args after --
```

Scripts run with `node_modules/.bin` on the PATH, so `"lint": "eslint ."` just works. `pre`/`post` hooks
(`prebuild`, `postbuild`) run automatically around a script.

## Updating packages

```bash
npm outdated         # what's behind?
npm update           # update within the semver ranges in package.json
npm install express@latest   # jump to the newest version (may be a new major)
npm ci               # clean, exact install from package-lock.json (use in CI)
npm audit            # known vulnerabilities
```

## Semantic versioning

`MAJOR.MINOR.PATCH`: bump **MAJOR** for breaking changes, **MINOR** for new features, **PATCH** for fixes.

| Range | Means | Allows |
|---|---|---|
| `1.2.3` | exactly | 1.2.3 |
| `^1.2.3` | compatible | `>=1.2.3 <2.0.0` |
| `~1.2.3` | patch updates | `>=1.2.3 <1.3.0` |
| `^0.2.3` | (0.x is unstable) | `>=0.2.3 <0.3.0` |
| `*` / `latest` | anything | don't |

## Creating packages

1. `npm init`, pick a unique `name`, set `version`, `main`/`exports`, `type`, `files` (what gets published).
2. `npm login`, then `npm publish` (`--access public` for scoped `@you/pkg` names).
3. Release new versions with `npm version patch|minor|major` + `npm publish`.
4. Test locally before publishing with `npm link` or `npm pack`.

## npm workspaces

Multiple packages in one repository (a monorepo), linked together automatically:

```json
// root package.json
{ "name": "my-monorepo", "private": true, "workspaces": ["packages/*"] }
```

```bash
npm install                              # installs and links every workspace
npm run test --workspace=api             # one workspace   (-w api)
npm run build --workspaces               # all workspaces  (-ws)
npm install zod -w api                   # add a dependency to one workspace
```

## Exercises

| Exercise | Topic |
|---|---|
| `npm1` | Semantic versioning: `^` and `~` |
| `npm2` | package.json: name, version, type, scripts, devDependencies, bin |
| `npm3` | npm CLI: install, global, dev, npx, outdated, ci, run |
| `npm4` | Workspaces |

## Further reading

- [npm docs](https://docs.npmjs.com/) · [package.json reference](https://docs.npmjs.com/cli/configuring-npm/package-json)
- [semver.org](https://semver.org/) · [npm semver calculator](https://semver.npmjs.com/)
- [Workspaces](https://docs.npmjs.com/cli/using-npm/workspaces)
