// Type-aware lint. typescript-eslint needs the TypeScript 6 API, so keep `typescript` on 6.x.
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import solid from 'eslint-plugin-solid/configs/typescript'
import tseslint from 'typescript-eslint'

export default defineConfig(
  { ignores: ['.wrangler/', 'dist/'] },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  solid,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {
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
