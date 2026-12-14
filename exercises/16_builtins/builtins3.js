// I AM NOT DONE
// Read first: docs/16-common-built-in-modules.md
// builtins3.js
//
// Common built-in modules, part 3: URL and URLSearchParams (globals in Node.js,
// also exported from 'node:url'). Never parse URLs with string splitting!

import { test } from 'node:test';
import assert from 'node:assert/strict';

function parseSearch(href) {
  const query = href.split('?')[1];
  return { host: '', q: query, page: 1 };
}

function buildSearch(base, q, page) {
  return `${base}/search?q=${q}&page=${page}`;
}

test('parse', () => {
  assert.deepEqual(parseSearch('https://example.com/search?q=node%20streams&page=2#top'), {
    host: 'example.com',
    q: 'node streams',
    page: 2,
  });
  assert.equal(parseSearch('https://example.com/search?q=x').page, 1);
});

test('build with proper encoding', () => {
  assert.equal(buildSearch('https://example.com', 'a&b=c', 3), 'https://example.com/search?q=a%26b%3Dc&page=3');
});
