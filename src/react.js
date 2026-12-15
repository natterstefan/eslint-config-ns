// @ts-check

// https://www.npmjs.com/package/@eslint-react/eslint-plugin
import eslintReact from '@eslint-react/eslint-plugin'
// https://www.npmjs.com/package/eslint-plugin-jsx-a11y-x
import jsxA11y from 'eslint-plugin-jsx-a11y-x'
// https://www.npmjs.com/package/eslint-plugin-react-hooks
import reactHooks from 'eslint-plugin-react-hooks'

import { ERROR, OFF } from './config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  // lint .jsx files, which ESLint does not match by default
  { name: 'eslint-config-ns/react/files', files: ['**/*.jsx'] },
  eslintReact.configs.recommended,
  jsxA11y.configs.recommended,
  {
    plugins: { 'react-hooks': reactHooks },
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { __DEV__: true },
    },
    rules: {
      /**
       * These Rules of React checks belong to the React Compiler. The
       * "react-compiler" preset turns on eslint-plugin-react-hooks' version
       * of them, so the copies in @eslint-react stay off in both cases.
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

      /**
       * The classic hook rules. The React Compiler rules of
       * eslint-plugin-react-hooks are in the opt-in "react-compiler" preset.
       */
      'react-hooks/rules-of-hooks': ERROR,
      'react-hooks/exhaustive-deps': ERROR,
    },
  },
]

export default config
