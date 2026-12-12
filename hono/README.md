# Hono on Cloudflare Workers

A small API starter: Hono, TypeScript, Zod validation, bearer-token auth, structured logs and tests that run inside workerd.

## Quick start

```bash
pnpm install
cp .dev.vars.example .dev.vars   # set JWT_SECRET and INTERNAL_KEY
pnpm dev                         # http://localhost:8787
```

| Script           | What it does                                         |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Local Worker with `wrangler dev`.                    |
| `pnpm test`      | Vitest inside workerd (`@cloudflare/vitest-plugin`). |
| `pnpm typecheck` | `tsc --noEmit`.                                      |
| `pnpm lint`      | ESLint with type-aware rules.                        |
| `pnpm format`    | Prettier.                                            |
| `pnpm types`     | Regenerate binding types after editing wrangler.     |
| `pnpm deploy`    | Deploy to Cloudflare.                                |

Production secrets: `wrangler secret put JWT_SECRET` and `wrangler secret put INTERNAL_KEY`.

## Layout

```
src/index.ts                  Worker entrypoint. Export queue/scheduled handlers and Durable Objects here.
src/app.ts                    Middleware order and route mounting.
src/env.ts                    Bindings (Env) and request context (Variables). Add new bindings here.
src/errors.ts                 errorResponse(): the one error body, { code, status, message }.
src/validator.ts              validate(): zValidator that fails with that same error body.
src/middleware/               requestContext, cors, auth, internalKey.
src/routes/                   health (public), me (user), internal (internal key).
src/services/auth.ts          Token verification. The only file that knows the identity provider.
src/services/logger.ts        JSON logger with child loggers.
test/                         Tests with signed tokens against the real app.
```

## How requests flow

1. `requestContext` assigns `X-Request-Id` and a request logger, and logs one `request_completed` line.
2. `secureHeaders`, `cors` (allowlist from `CORS_ORIGINS`) and a 1 MB `bodyLimit`.
3. Public routes (`/health`).
4. `authMiddleware` accepts `X-Internal-Key` or `Authorization: Bearer <jwt>`. After this point every request is authenticated.
5. `requireUser` (routes for a user's own data) and `internalOnly` (maintenance routes) narrow access per router.

Unknown routes and unhandled errors use the same `{ code, status, message }` body as auth and validation failures.

## Making it yours

- **Identity provider**: edit `verifyBearerToken` in `src/services/auth.ts`. The default verifies an HS256 JWT and reads `sub`. For Clerk, call `verifyToken` from `@clerk/backend` there and drop `JWT_SECRET`.
- **A new resource**: add `src/routes/<name>.ts`, a `Hono<AppContext>` router, and mount it in `src/app.ts`. Use `validate('json', schema)` for bodies.
- **A binding** (KV, D1, R2, queues): add it to `wrangler.jsonc`, then to `Env` in `src/env.ts`. The tests pick it up from the wrangler config.
- **Tests**: `test/helpers.ts` signs real tokens, so tests exercise the same auth path as production. Add secrets for tests in `vitest.config.ts`.
- **Rename**: change `name` in `wrangler.jsonc` and `package.json`.
