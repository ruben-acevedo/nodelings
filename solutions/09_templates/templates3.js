// templates3.js
//
// Escaping and Express integration. A comment form is vulnerable to XSS
// (cross-site scripting): fix it, then render it through Express.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import ejs from 'ejs';
import express from 'express';

const comment = '<p class="comment"><%= text %></p>';

test('user input is escaped', () => {
  const html = ejs.render(comment, { text: '<script>alert("hacked")</script>' });
  assert.equal(html, '<p class="comment">&lt;script&gt;alert(&#34;hacked&#34;)&lt;/script&gt;</p>');
});

test('render through express', async (t) => {
  const app = express();
  app.set('views', `${import.meta.dirname}/views`);
  app.set('view engine', 'ejs');
  app.get('/', (req, res) => res.render('list', { title: 'Shopping', items: ['eggs'] }));
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const html = await (await fetch(`http://localhost:${server.address().port}/`)).text();
  assert.match(html, /<h1>Shopping<\/h1>/);
  assert.match(html, /<li>eggs<\/li>/);
});
