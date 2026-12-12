import { Hono } from 'hono'
import type { AppContext } from '../env'

/** Public liveness check for uptime monitors and load balancers. */
const health = new Hono<AppContext>()

health.get('/', c => c.json({ status: 'healthy', environment: c.env.ENVIRONMENT ?? 'unknown' }))

export default health
