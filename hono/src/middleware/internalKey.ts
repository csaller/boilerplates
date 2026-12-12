import type { MiddlewareHandler } from 'hono'
import type { AppContext } from '../env'
import { errorResponse } from '../errors'

/** Gate for internal-only routes: requires a matching `X-Internal-Key` header. */
export const internalOnly: MiddlewareHandler<AppContext> = async (c, next) => {
  if (!c.get('isInternal')) {
    c.get('log').warn('internal_access_denied')
    return errorResponse(c, 403, 'FORBIDDEN', 'Internal access only')
  }
  return next()
}
