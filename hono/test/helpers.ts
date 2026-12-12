import { env } from 'cloudflare:test'
import { sign } from 'hono/jwt'
import app from '../src/app'

/** Call the app with the test bindings, as the Worker runtime would. */
export const request = (path: string, init?: RequestInit) => app.request(path, init, env)

/** A valid bearer token for `userId`, signed with the test secret. */
export async function authHeaders(userId = 'user_1'): Promise<Record<string, string>> {
  const token = await sign({ sub: userId }, env.JWT_SECRET, 'HS256')
  return { Authorization: `Bearer ${token}` }
}

export const INTERNAL_HEADERS = { 'X-Internal-Key': 'test-internal-key' }
