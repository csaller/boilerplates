import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { secureHeaders } from 'hono/secure-headers'
import type { AppContext } from './env'
import { errorResponse } from './errors'
import { authMiddleware } from './middleware/auth'
import { cors } from './middleware/cors'
import { requestContext } from './middleware/requestContext'
import health from './routes/health'
import internal from './routes/internal'
import me from './routes/me'
import { errMsg } from './services/logger'

const app = new Hono<AppContext>()

// Request id + structured request lifecycle logging.
app.use('*', requestContext)
app.use('*', secureHeaders())
// Answers preflight requests, so it must run before auth.
app.use('*', cors)
app.use(
  '*',
  bodyLimit({
    maxSize: 1024 * 1024,
    onError: c => errorResponse(c, 413, 'PAYLOAD_TOO_LARGE', 'Request body too large')
  })
)

app.notFound(c => errorResponse(c, 404, 'NOT_FOUND', 'Not found'))

// Anything thrown and not handled becomes a 500 with the standard error body.
app.onError((error, c) => {
  c.get('log').error('unhandled_error', { error: errMsg(error) })
  return errorResponse(c, 500, 'INTERNAL_ERROR', 'Internal server error')
})

// ─── Public routes ───────────────────────────────────────────────────────────

app.route('/health', health)

// ─── Authenticated routes (bearer token or internal key) ─────────────────────

app.use('*', authMiddleware)

app.route('/internal', internal)
app.route('/me', me)

export default app
