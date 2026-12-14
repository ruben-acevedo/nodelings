# 11. Testing

> Roadmap: [Testing](https://roadmap.sh/nodejs) · Exercises: `exercises/11_testing`

Every nodelings exercise is a test file, so you've been reading tests since `intro1`. Now you'll write them.

## Kinds of tests

- **Unit**: one function or module, in isolation, fast.
- **Integration**: several pieces together (your API + a real database).
- **End-to-end (E2E)**: the whole app through a real browser or HTTP client, like a user.

Aim for many unit tests, fewer integration tests, and a handful of E2E tests.

## node:test (built-in)

```js
import { describe, it, before, beforeEach, after, mock } from 'node:test';
import assert from 'node:assert/strict';

describe('Cart', () => {
  let cart;
  beforeEach(() => { cart = new Cart(); });   // fresh state for every test

  it('adds items', () => {
    cart.add('book', 20);
    assert.equal(cart.total(), 20);
  });

  it('rejects bad prices', () => {
    assert.throws(() => cart.add('x', -1), RangeError);
  });
});
```

```bash
node --test                          # finds *.test.js, test/**/*.js ...
node --test --watch
node --test --experimental-test-coverage
node --test --test-name-pattern="Cart"
```

### Assertions

| | |
|---|---|
| `assert.equal(a, b)` | `a === b` (with `node:assert/strict`) |
| `assert.deepEqual(a, b)` | same structure and values |
| `assert.ok(x)` | truthy |
| `assert.throws(fn, Err)` | sync error |
| `await assert.rejects(promise, Err)` | async error |
| `assert.match(str, /re/)` | regex |

### Mocks

```js
const spy = mock.fn();                          // records calls
spy.mock.callCount(); spy.mock.calls[0].arguments;
t.mock.method(mailer, 'send', () => 'queued');  // replace a method, restored after the test
t.mock.timers.enable({ apis: ['setTimeout'] }); t.mock.timers.tick(1000); // fake time
```

## Jest

The long-time most popular runner: zero-config, snapshots, built-in mocking and coverage.

```js
test('adds', () => { expect(add(1, 2)).toBe(3); });
const fn = jest.fn(); jest.mock('./mailer');
```

## Vitest

Jest-compatible API powered by Vite: very fast, native ESM and TypeScript, watch mode by default.

```js
import { test, expect, vi } from 'vitest';
test('adds', () => { expect(add(1, 2)).toBe(3); });
const fn = vi.fn();
```

## End-to-end: Cypress and Playwright

Drive a real browser against your running app.

```js
// Playwright
import { test, expect } from '@playwright/test';
test('login', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Welcome, Ada')).toBeVisible();
});

// Cypress
it('login', () => {
  cy.visit('/login');
  cy.get('input[name=email]').type('ada@example.com');
  cy.contains('Sign in').click();
  cy.contains('Welcome, Ada');
});
```

Playwright supports Chromium, Firefox and WebKit, and runs tests in parallel. Cypress runs inside the browser
and has an excellent interactive debugging UI.

## Testing HTTP APIs

Start the server on port `0` (a random free port) and hit it with `fetch`, or use the framework's in-memory
helpers (`fastify.inject()`, `hono app.request()`, `supertest` for Express). You've seen both styles in
[chapter 7](07-building-and-consuming-apis.md).

## Exercises

| Exercise | Topic |
|---|---|
| `testing1` | Choosing the right assertion |
| `testing2` | `describe`/`it` and hooks |
| `testing3` | Spies, method mocks, fake timers |

## Further reading

- [Test runner API](https://nodejs.org/api/test.html) · [assert API](https://nodejs.org/api/assert.html)
- [Jest](https://jestjs.io/) · [Vitest](https://vitest.dev/) · [Playwright](https://playwright.dev/) · [Cypress](https://www.cypress.io/)
