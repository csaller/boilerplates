import type { Env as AppEnv } from '../src/env'

// The `env` from 'cloudflare:test' is typed as `Cloudflare.Env`; make it our bindings.
declare global {
  namespace Cloudflare {
    // Declaration merging needs an interface here, even an empty one.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface Env extends AppEnv {}
  }
}

export {}
