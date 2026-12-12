import type { MiddlewareHandler } from 'hono'
import type { AppContext } from '../env'
import { makeLogger } from '../services/logger'

/**
 * Assigns a request id and a request-scoped logger to the context.
 * Runs first so even rejected requests are correlated. The auth middleware adds
 * `userId` to the logger once the token is verified.
 */
export const requestContext: MiddlewareHandler<AppContext> = async (c, next) => {
  const startedAt = performance.now()
  const reqId = crypto.randomUUID()
  c.set('reqId', reqId)
  c.set('log', makeLogger({ reqId, method: c.req.method, path: c.req.path }))
  await next()
  // Echo the id on every response (including auth rejections) for client-side tracing.
  c.header('X-Request-Id', reqId)
  c.get('log').info('request_completed', {
    status: c.res.status,
    durationMs: performance.now() - startedAt
  })
}
