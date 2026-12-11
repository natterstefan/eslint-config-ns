// @ts-check

// https://www.npmjs.com/package/@eslint-react/eslint-plugin
import eslintReact from '@eslint-react/eslint-plugin'
// https://www.npmjs.com/package/eslint-plugin-jsx-a11y
// @ts-expect-error -- eslint-plugin-jsx-a11y ships no type declarations
import jsxA11y from 'eslint-plugin-jsx-a11y'
// https://www.npmjs.com/package/eslint-plugin-react-hooks
import reactHooks from 'eslint-plugin-react-hooks'

import { ERROR, OFF } from './config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
export default [
  // lint .jsx files, which ESLint does not match by default
  { name: 'eslint-config-ns/react/files', files: ['**/*.jsx'] },
  eslintReact.configs.recommended,
  reactHooks.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  {
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { __DEV__: true },
    },
    rules: {
      /**
       * eslint-plugin-react-hooks reports these; turn off the copies in
       * @eslint-react so each problem is reported once.
       */
      '@eslint-react/error-boundaries': OFF,
      '@eslint-react/exhaustive-deps': OFF,
      '@eslint-react/globals': OFF,
      '@eslint-react/immutability': OFF,
      '@eslint-react/purity': OFF,
      '@eslint-react/refs': OFF,
      '@eslint-react/rules-of-hooks': OFF,
      '@eslint-react/set-state-in-effect': OFF,
      '@eslint-react/set-state-in-render': OFF,
      '@eslint-react/static-components': OFF,
      '@eslint-react/unsupported-syntax': OFF,
      '@eslint-react/use-memo': OFF,

      // rules for https://www.npmjs.com/package/eslint-plugin-react-hooks
      'react-hooks/rules-of-hooks': ERROR,
      'react-hooks/exhaustive-deps': ERROR,
    },
  },
]
