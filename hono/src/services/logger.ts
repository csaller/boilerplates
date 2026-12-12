/**
 * Structured logger for Cloudflare Workers.
 *
 * Emits one JSON object per line via `console[level]`, which Workers Logs ingests and
 * indexes by field. The requestContext middleware attaches a per-request logger with a
 * request id, so every event for one request can be correlated.
 */
export type LogFields = Record<string, unknown>
type Level = 'debug' | 'info' | 'warn' | 'error'

export interface Logger {
  debug(msg: string, fields?: LogFields): void
  info(msg: string, fields?: LogFields): void
  warn(msg: string, fields?: LogFields): void
  error(msg: string, fields?: LogFields): void
  /** Derive a logger that always includes the given fields (e.g. `{ userId }`). */
  child(fields: LogFields): Logger
}

export function makeLogger(base: LogFields = {}): Logger {
  const emit = (level: Level, msg: string, fields?: LogFields) => {
    console[level](JSON.stringify({ level, msg, ...base, ...fields }))
  }
  return {
    debug: (m, f) => emit('debug', m, f),
    info: (m, f) => emit('info', m, f),
    warn: (m, f) => emit('warn', m, f),
    error: (m, f) => emit('error', m, f),
    child: fields => makeLogger({ ...base, ...fields })
  }
}

/** Normalize an unknown thrown value to a message string for logging. */
export const errMsg = (e: unknown): string => (e instanceof Error ? e.message : String(e))
