import { verify } from 'hono/jwt'
import type { Env } from '../env'

export interface AuthenticatedUser {
  userId: string
}

/**
 * Verifies a bearer token and returns who it belongs to. Throws when the token is invalid.
 *
 * This is the one place that knows the identity provider. The default checks an HS256 JWT
 * signed with JWT_SECRET and reads the user id from `sub`. To use Clerk, Auth0 or similar,
 * replace the body (e.g. `verifyToken` from `@clerk/backend`); the middleware does not change.
 */
export async function verifyBearerToken(env: Env, token: string): Promise<AuthenticatedUser> {
  const claims = await verify(token, env.JWT_SECRET, 'HS256')
  if (typeof claims.sub !== 'string' || claims.sub.length === 0) {
    throw new Error('Token subject is missing')
  }
  return { userId: claims.sub }
}
