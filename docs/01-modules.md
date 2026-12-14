# 1. Modules

> Roadmap: [Modules](https://roadmap.sh/nodejs) · Exercises: `exercises/01_modules`

A module is a file with its own scope. Whatever it doesn't export stays private. Node.js supports **two** module
systems, and you'll meet both in real projects.

## CommonJS (CJS)

The original Node.js system. It's synchronous and still everywhere on npm.

```js
// math.cjs
function add(a, b) { return a + b; }
module.exports = { add };          // export

// app.cjs
const { add } = require('./math.cjs'); // import (the extension is optional in CJS)
```

- `module.exports` is what `require()` returns. `exports` is just a shortcut that points to it. **Re-assigning
  `exports = ...` breaks that link**, so always assign to `module.exports` when you export a whole object.
- Modules are **cached**: the second `require` of the same file returns the same object.
- CJS-only variables: `require`, `module`, `exports`, `__filename`, `__dirname`.

## ES Modules (ESM)

The official JavaScript standard, also used in browsers.

```js
// shapes.js
export const PI = 3.14159;                 // named export
export function area(r) { return PI * r * r; }
export default class Circle {}             // default export (one per module)

// app.js
import Circle, { PI, area } from './shapes.js'; // file extension REQUIRED
import * as shapes from './shapes.js';          // namespace import
const { heavy } = await import('./heavy.js');   // dynamic import, top-level await works
```

A file is treated as ESM when:

- it ends in `.mjs`, or
- it ends in `.js` and the nearest `package.json` has `"type": "module"`.

A file is CommonJS when it ends in `.cjs`, or ends in `.js` without `"type": "module"`.

ESM has no `__dirname`/`__filename`/`require`. Use `import.meta.dirname`, `import.meta.filename`,
`import.meta.url` and `createRequire(import.meta.url)` instead.

## Interop

```js
// ESM importing CommonJS: module.exports becomes the default export
import legacy from './legacy.cjs';

// CommonJS loading ESM: dynamic import works everywhere,
// and recent Node.js versions also support require() of synchronous ESM
const { area } = await import('./shapes.js');
```

## Creating & importing your own modules

Keep modules small and focused, export a clear surface, and import with relative paths (`./`, `../`). Bare
specifiers (`'express'`) resolve from `node_modules`, and `node:` specifiers (`'node:fs'`) are built-in modules.
Always use the `node:` prefix for built-ins: it's explicit and can't be shadowed by an npm package.

## The `global` keyword

`global` (and the standard `globalThis`) is the object that holds globals like `setTimeout`, `process`, `URL`.
Unlike browser scripts, a top-level `var`/`let`/`const` in a Node module does **not** create a global. You'd have to
write `globalThis.x = ...`. Avoid it: hidden globals make code hard to follow and test.

## Exercises

| Exercise | Topic |
|---|---|
| `modules1` | `require` and destructuring |
| `modules2` | `module.exports` vs `exports` |
| `modules3` | ESM named and default imports |
| `modules4` | ESM exports |
| `modules5` | Interop, `createRequire`, `import.meta.dirname` |
| `modules6` | `global` / `globalThis` |

## Further reading

- [CommonJS modules](https://nodejs.org/api/modules.html)
- [ECMAScript modules](https://nodejs.org/api/esm.html)
- [Packages: "type", "exports"](https://nodejs.org/api/packages.html)
