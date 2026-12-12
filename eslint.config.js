import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // `motion.div` and `<Icon />` are JSX usages that core ESLint cannot see,
      // so identifiers starting with a capital letter (or `motion`) are exempt.
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^(motion|[A-Z_])',
          argsIgnorePattern: '^(motion|[A-Z_])',
          caughtErrors: 'none',
          ignoreRestSiblings: true,
        },
      ],
      // Context/animation modules intentionally export hooks and helpers too.
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
])
