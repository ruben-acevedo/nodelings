// db4.js
//
// ORMs and query builders (Prisma, Drizzle, Knex, Sequelize, TypeORM, Mongoose)
// map your objects to queries. Build a tiny repository to see what they do for you.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT, author TEXT, published INTEGER);
  INSERT INTO posts (title, author, published) VALUES
    ('Streams 101', 'ada', 1), ('Draft', 'ada', 0), ('Workers', 'grace', 1);
`);

function createRepository(table, columns) {
  return {
    // findMany({ author: 'ada', published: 1 }) -> rows matching every condition, ordered by id
    findMany(where = {}) {
      const keys = Object.keys(where);
      for (const k of keys) if (!columns.includes(k)) throw new Error(`unknown column ${k}`);
      const clause = keys.length ? ` WHERE ${keys.map((k) => `${k} = ?`).join(' AND ')}` : '';
      return db.prepare(`SELECT * FROM ${table}${clause} ORDER BY id`).all(...Object.values(where));
    },
  };
}

const posts = createRepository('posts', ['id', 'title', 'author', 'published']);

test('findMany', () => {
  assert.equal(posts.findMany().length, 3);
  assert.deepEqual(posts.findMany({ author: 'ada' }).map((p) => p.title), ['Streams 101', 'Draft']);
  assert.deepEqual(posts.findMany({ author: 'ada', published: 1 }).map((p) => p.title), ['Streams 101']);
});

test('unknown columns are refused', () => {
  assert.throws(() => posts.findMany({ '1=1; DROP TABLE posts; --': 1 }), /unknown column/);
});
