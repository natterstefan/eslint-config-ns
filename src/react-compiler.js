// @ts-check

// https://www.npmjs.com/package/eslint-plugin-react-hooks
import reactHooks from 'eslint-plugin-react-hooks'

import { ERROR } from './config.js'

/**
 * Opt-in: the React Compiler rules of eslint-plugin-react-hooks. They check
 * the Rules of React the compiler relies on, so turn them on in projects that
 * use the React Compiler, or that want to get ready for it. Use it together
 * with the "react" preset.
 *
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    name: 'eslint-config-ns/react-compiler',
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.flat.recommended.rules,
      // the "react" preset reports missing dependencies as errors
      'react-hooks/exhaustive-deps': ERROR,
    },
  },
]

export default config
