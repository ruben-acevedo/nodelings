# 10. Working with Databases

> Roadmap: [Working with Databases](https://roadmap.sh/nodejs) · Exercises: `exercises/10_databases`

The exercises use **SQLite**, which is built into Node.js (`node:sqlite`), so you don't need to install a database
server. Everything you learn carries over to PostgreSQL, MySQL and friends.

## Relational databases

Tables with a fixed schema, related through keys, queried with SQL. Examples: PostgreSQL, MySQL/MariaDB, SQLite,
SQL Server.

### Native drivers

The lowest level: you write SQL, the driver sends it.

```js
import { DatabaseSync } from 'node:sqlite';           // SQLite, built-in
const db = new DatabaseSync('app.db');
db.prepare('INSERT INTO users (name) VALUES (?)').run('Ada');
db.prepare('SELECT * FROM users WHERE id = ?').get(1);

import pg from 'pg';                                   // PostgreSQL
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [1]);

import mysql from 'mysql2/promise';                    // MySQL
const [rows2] = await conn.execute('SELECT * FROM users WHERE id = ?', [1]);
```

**Always use placeholders** (`?`, `$1`, `:name`). Building SQL with string concatenation enables **SQL injection**.

Use **transactions** for multi-step writes that must succeed or fail together (`BEGIN` / `COMMIT` / `ROLLBACK`), and
a **connection pool** in servers.

### ORMs and query builders

| Tool | Style | Notes |
|---|---|---|
| [Knex.js](https://knexjs.org/) | Query builder | `knex('users').where({ id: 1 }).first()`, migrations, many dialects |
| [Prisma](https://www.prisma.io/) | Schema-first ORM | `schema.prisma` → generated, fully typed client: `prisma.user.findMany({ where })` |
| [Drizzle](https://orm.drizzle.team/) | TypeScript SQL-like ORM | Schema in TS, queries look like SQL, zero runtime overhead |
| [Sequelize](https://sequelize.org/) | Classic ORM | Models, associations, hooks. Mature and widespread |
| [TypeORM](https://typeorm.io/) | Decorator ORM | Entities with decorators, Active Record or Data Mapper, popular with NestJS |

```js
// Knex
await knex('posts').where({ author: 'ada', published: true }).orderBy('id');
// Prisma
await prisma.post.findMany({ where: { author: 'ada', published: true }, orderBy: { id: 'asc' } });
// Drizzle
await db.select().from(posts).where(and(eq(posts.author, 'ada'), eq(posts.published, true)));
```

ORMs give you productivity and type safety, plus **migrations** (versioned schema changes). They can hide what SQL
actually runs, so learn SQL first and turn on query logging.

## Document databases

Schemaless JSON-like documents grouped in collections. MongoDB is the main one.

### Native driver

```js
import { MongoClient } from 'mongodb';
const client = new MongoClient(process.env.MONGO_URL);
const users = client.db('app').collection('users');
await users.insertOne({ name: 'Ada', tags: ['math'] });
await users.find({ tags: 'math' }).toArray();
```

### Mongoose

An ODM (object document mapper) that adds schemas, validation, defaults and middleware on top of MongoDB.

```js
import mongoose from 'mongoose';
await mongoose.connect(process.env.MONGO_URL);
const User = mongoose.model('User', new mongoose.Schema({ name: { type: String, required: true }, age: Number }));
await User.create({ name: 'Ada' });
await User.find({ age: { $gte: 18 } });
```

### Prisma (MongoDB)

Prisma also supports MongoDB with the same typed client API as for SQL databases.

## Exercises

| Exercise | Topic |
|---|---|
| `db1` | Native driver: `node:sqlite`, prepared statements |
| `db2` | SQL injection and placeholders |
| `db3` | Transactions |
| `db4` | What an ORM/query builder does for you |
| `quiz3` | A REST API backed by SQLite |

## Further reading

- [node:sqlite](https://nodejs.org/api/sqlite.html) · [node-postgres](https://node-postgres.com/) · [MongoDB Node driver](https://www.mongodb.com/docs/drivers/node/current/)
- [Prisma](https://www.prisma.io/docs) · [Drizzle](https://orm.drizzle.team/docs/overview) · [Mongoose](https://mongoosejs.com/docs/)
- [OWASP: SQL injection](https://owasp.org/www-community/attacks/SQL_Injection)
