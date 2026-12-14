// builtins3.js
//
// Common built-in modules, part 3: URL and URLSearchParams (globals in Node.js,
// also exported from 'node:url'). Never parse URLs with string splitting!

import { test } from 'node:test';
import assert from 'node:assert/strict';

function parseSearch(href) {
  const url = new URL(href);
  return { host: url.hostname, q: url.searchParams.get('q'), page: Number(url.searchParams.get('page') ?? 1) };
}

function buildSearch(base, q, page) {
  const url = new URL('/search', base);
  url.searchParams.set('q', q);
  url.searchParams.set('page', String(page));
  return url.href;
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
