import type { MiddlewareHandler } from 'hono'
import type { AppContext } from '../env'
import { errorResponse } from '../errors'
import { verifyBearerToken } from '../services/auth'
import { errMsg } from '../services/logger'

/**
 * Authenticates every route registered after it: an `X-Internal-Key` header OR a
 * `Authorization: Bearer <token>`. Sets `userId` and `isInternal` on the context.
 */
export const authMiddleware: MiddlewareHandler<AppContext> = async (c, next) => {
  const log = c.get('log')
  c.set('isInternal', false)
  c.set('userId', null)

  const internalKey = c.req.header('X-Internal-Key')
  if (internalKey && internalKey === c.env.INTERNAL_KEY) {
    c.set('isInternal', true)
    return next()
  }

  const authHeader = c.req.header('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    log.warn('unauthorized', { reason: 'missing_bearer' })
    return errorResponse(c, 401, 'UNAUTHORIZED', 'Unauthorized')
  }

  try {
    const { userId } = await verifyBearerToken(c.env, authHeader.slice(7))
    c.set('userId', userId)
    c.set('log', log.child({ userId }))
  } catch (error) {
    log.warn('auth_verification_failed', { reason: errMsg(error).slice(0, 160) })
    return errorResponse(c, 401, 'UNAUTHORIZED', 'Unauthorized')
  }
  return next()
}

/** Guard for routes that act on a user's own data: the internal key alone is not enough. */
export const requireUser: MiddlewareHandler<AppContext> = async (c, next) => {
  if (!c.get('userId')) return errorResponse(c, 401, 'UNAUTHORIZED', 'Unauthorized')
  return next()
}
