import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vitest/config'

// Tests run inside workerd, so they see the same runtime as production.
export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: './wrangler.jsonc' },
      miniflare: {
        // Secrets are not in wrangler.jsonc; provide test values here.
        bindings: {
          JWT_SECRET: 'test-jwt-secret',
          INTERNAL_KEY: 'test-internal-key',
          ENVIRONMENT: 'test'
        }
      }
    })
  ],
  test: { include: ['test/**/*.test.ts'] }
})
