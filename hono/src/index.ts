import app from './app'
import type { Env } from './env'

// Other handlers (queue, scheduled) and Durable Object classes are exported from here.
export default {
  fetch: app.fetch
} satisfies ExportedHandler<Env>
