// I AM NOT DONE
// Read first: docs/09-template-engines.md
// templates2.js
//
// Pug (formerly Jade): a whitespace-sensitive template language.
// Write the `nav` template so it renders the links in `links`.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import pug from 'pug';

const nav = `
nav
  a(href="/") Home
`;

const card = `
.card
  h2 Hello, #{name}!
  if admin
    span.badge admin
`;

test('pug basics', () => {
  assert.equal(pug.render(card, { name: 'Ada', admin: true }), '<div class="card"><h2>Hello, Ada!</h2><span class="badge">admin</span></div>');
  assert.equal(pug.render(card, { name: 'Bob', admin: false }), '<div class="card"><h2>Hello, Bob!</h2></div>');
});

test('loops and attributes', () => {
  const links = [
    { url: '/', label: 'Home' },
    { url: '/docs', label: 'Docs' },
  ];
  assert.equal(pug.render(nav, { links }), '<nav><a href="/">Home</a><a href="/docs">Docs</a></nav>');
});
