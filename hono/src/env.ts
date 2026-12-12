import type { Logger } from './services/logger'

/**
 * Worker bindings and Hono context types.
 * Secrets come from `.dev.vars` locally and `wrangler secret put` in production;
 * everything else comes from wrangler.jsonc. Add new bindings here.
 */
export interface Env {
  // HS256 secret for bearer tokens (services/auth.ts).
  JWT_SECRET: string
  // Shared key for service-to-service calls (middleware/internalKey.ts).
  INTERNAL_KEY: string
  ENVIRONMENT?: string
  // Comma-separated browser origins allowed by CORS (middleware/cors.ts).
  CORS_ORIGINS?: string
}

/** Values middleware put on the request context. */
export type Variables = {
  reqId: string
  log: Logger
  // Set by authMiddleware; null for an internal-key call with no user.
  userId: string | null
  isInternal: boolean
}

export type AppContext = { Bindings: Env; Variables: Variables }
