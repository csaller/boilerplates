import type { MiddlewareHandler } from 'hono'
import { cors as honoCors } from 'hono/cors'
import type { AppContext } from '../env'

/**
 * CORS for browser clients. Only origins listed in `CORS_ORIGINS` get CORS headers.
 * Credentials are off: clients send a Bearer token, never cookies.
 */
export const cors: MiddlewareHandler<AppContext> = (c, next) => {
  const allowed = new Set(
    (c.env.CORS_ORIGINS ?? '')
      .split(',')
      .map(origin => origin.trim().replace(/\/$/, ''))
      .filter(Boolean)
  )
  return honoCors({
    origin: origin => (allowed.has(origin) ? origin : null),
    allowMethods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowHeaders: ['Authorization', 'Content-Type', 'X-Internal-Key'],
    exposeHeaders: ['X-Request-Id'],
    maxAge: 86_400
  })(c, next)
}
