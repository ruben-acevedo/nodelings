# 9. Template Engines

> Roadmap: [Template Engines](https://roadmap.sh/nodejs) · Exercises: `exercises/09_templates`

Template engines turn **a template + data** into HTML on the server (server-side rendering). They're used for
classic multi-page websites, emails, and any HTML output.

## EJS

"Embedded JavaScript": plain HTML with JavaScript tags.

```ejs
<h1><%= title %></h1>               <%# escaped output %>
<%- include('partials/nav') %>      <%# raw output: only for HTML you trust %>
<ul>
  <% items.forEach((item) => { %>    <%# logic, no output %>
    <li><%= item %></li>
  <% }) %>
</ul>
```

```js
import ejs from 'ejs';
ejs.render('<p><%= name %></p>', { name: 'Ada' });
await ejs.renderFile('views/list.ejs', data);
```

## Pug

Indentation-based, no closing tags (formerly Jade).

```pug
nav
  each link in links
    a(href=link.url)= link.label
.card
  h2 Hello, #{name}!
  if admin
    span.badge admin
```

```js
import pug from 'pug';
pug.render(source, data);
const template = pug.compileFile('views/card.pug'); // compile once, render many times
template({ name: 'Ada' });
```

## Marko

A component-based, HTML-first language from eBay with **streaming** rendering and fine-grained reactivity. It
blurs the line between server templates and frontend components.

```marko
<h1>Hello ${input.name}</h1>
<for|item| of=input.items>
  <li>${item}</li>
</for>
```

## Using an engine with Express

```js
app.set('views', path.join(import.meta.dirname, 'views'));
app.set('view engine', 'ejs');   // or 'pug'
app.get('/', (req, res) => res.render('list', { title: 'Todo', items }));
```

## Security: escape output

Output from users must be **escaped** (`<` → `&lt;`), or attackers can inject `<script>` tags (XSS, cross-site
scripting). Every engine escapes by default with its normal syntax (`<%= %>`, `#{}`, `${}`). The raw variants
(`<%- %>`, `!{}`, `$!{}`) are only for HTML you produced yourself.

## Exercises

| Exercise | Topic |
|---|---|
| `templates1` | EJS: output, loops, files |
| `templates2` | Pug: tags, interpolation, loops, attributes |
| `templates3` | Escaping (XSS) and Express `res.render` |

## Further reading

- [EJS](https://ejs.co/) · [Pug](https://pugjs.org/) · [Marko](https://markojs.com/)
- [Express: using template engines](https://expressjs.com/en/guide/using-template-engines.html)
- [OWASP: Cross-site scripting](https://owasp.org/www-community/attacks/xss/)
