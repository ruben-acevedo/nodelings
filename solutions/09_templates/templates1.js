// templates1.js
//
// Template engines render HTML on the server. EJS is "HTML with embedded JavaScript".
// 1. Fix `greeting` so it prints the user's name.
// 2. Write `menu`, a template that renders one <li> per dish, only for dishes that are vegan.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import ejs from 'ejs';

const greeting = '<p>Hello, <%= name %>!</p>';
const menu = '<ul><% dishes.filter((d) => d.vegan).forEach((d) => { %><li><%= d.name %></li><% }) %></ul>';

test('print a value', () => {
  assert.equal(ejs.render(greeting, { name: 'Ada' }), '<p>Hello, Ada!</p>');
});

test('loops and conditions', () => {
  const dishes = [
    { name: 'Falafel', vegan: true },
    { name: 'Burger', vegan: false },
    { name: 'Salad', vegan: true },
  ];
  assert.equal(ejs.render(menu, { dishes }), '<ul><li>Falafel</li><li>Salad</li></ul>');
});

test('render a template file', async () => {
  const html = await ejs.renderFile(`${import.meta.dirname}/views/list.ejs`, { title: 'Todo', items: ['a', 'b'] });
  assert.equal(html, '<h1>Todo</h1>\n<ul>\n  <li>a</li>\n  <li>b</li>\n</ul>\n');
});
