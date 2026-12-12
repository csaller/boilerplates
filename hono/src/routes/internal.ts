import { Hono } from 'hono'
import type { AppContext } from '../env'
import { internalOnly } from '../middleware/internalKey'

/** Diagnostics and maintenance. Every route needs the internal key. */
const internal = new Hono<AppContext>()

internal.use('*', internalOnly)

// Which secrets and bindings are set, without their values. Extend as bindings are added.
internal.get('/env', c =>
  c.json({
    environment: c.env.ENVIRONMENT ?? 'not-set',
    hasJwtSecret: !!c.env.JWT_SECRET,
    hasInternalKey: !!c.env.INTERNAL_KEY
  })
)

export default internal
