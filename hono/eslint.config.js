// Type-aware lint. typescript-eslint needs the TypeScript 6 API, so keep `typescript` on 6.x.
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  { ignores: ['.wrangler/', 'dist/', 'worker-configuration.d.ts'] },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {
      // Hono handlers are async to match the handler interface even without an await.
      '@typescript-eslint/require-await': 'off',
      // `_name` marks a slot that is skipped on purpose.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }]
    }
  },
  {
    // This file is in no tsconfig, so lint it without type information.
    files: ['eslint.config.js'],
    extends: [tseslint.configs.disableTypeChecked]
  }
)
