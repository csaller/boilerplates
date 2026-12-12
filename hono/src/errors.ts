import type { Context } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'

/** Every error response has this body, so clients parse one shape. */
export interface ErrorBody {
  code: string
  status: number
  message: string
}

// Takes any Context so middleware option callbacks (bodyLimit, validators) can use it too.
export function errorResponse(
  c: Context,
  status: ContentfulStatusCode,
  code: string,
  message: string
) {
  return c.json<ErrorBody>({ code, status, message }, status)
}
