# 12. Logging

> Roadmap: [Logging](https://roadmap.sh/nodejs) · Exercises: `exercises/12_logging`

`console.log` is fine for scripts. A real service needs logs you can **filter** (levels), **search**
(structured JSON), and **ship** somewhere (files, a log platform).

## Principles

- **Levels**: `debug` < `info` < `warn` < `error` (some loggers add `trace` and `fatal`). Choose the minimum level
  per environment: `debug` locally, `info` in production.
- **Structured logs**: one JSON object per line: `{"level":"info","msg":"user created","userId":7}`. Tools like
  Loki, Elasticsearch, Datadog and CloudWatch can then query by field.
- **Context**: include request IDs, user IDs and durations, so one request can be followed across services.
- **Never log secrets**: passwords, tokens, full credit card numbers. Redact them.
- Write logs to **stdout/stderr** and let the platform collect them (the [twelve-factor](https://12factor.net/logs) way).

## Winston

A flexible logger with levels, formats and **transports** (destinations).

```js
import winston from 'winston';
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL ?? 'info',
  format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
  ],
});
logger.info('user created', { userId: 7 });
const reqLogger = logger.child({ requestId }); // context on every line
```

[pino](https://getpino.io/) is a faster alternative with the same ideas (it's Fastify's built-in logger).

## Morgan

HTTP request logging middleware for Express: one line per request.

```js
import morgan from 'morgan';
app.use(morgan('dev'));                       // colored, for development
app.use(morgan('combined'));                  // Apache-style, for production
app.use(morgan(':method :url :status :response-time ms', { stream: { write: (l) => logger.info(l.trim()) } }));
```

Pipe morgan into winston (as above) to get request logs and application logs in one place.

## Exercises

| Exercise | Topic |
|---|---|
| `logging1` | Levels, structured JSON, stdout vs stderr |
| `logging2` | winston: levels, formats, transports |
| `logging3` | morgan request logging |

## Further reading

- [winston](https://github.com/winstonjs/winston) · [morgan](https://github.com/expressjs/morgan) · [pino](https://getpino.io/)
