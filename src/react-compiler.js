// @ts-check

// https://www.npmjs.com/package/eslint-plugin-react-hooks
import reactHooks from 'eslint-plugin-react-hooks'

import { ERROR, WARN } from './config.js'

/**
 * Opt-in: the React Compiler rules of eslint-plugin-react-hooks that the
 * "react" preset leaves out. They report code the compiler cannot optimise
 * (and extra renders), so turn them on in projects that use the React
 * Compiler, or that want to get ready for it. Use it together with the
 * "react" preset.
 *
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    name: 'eslint-config-ns/react-compiler',
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/config': ERROR,
      'react-hooks/gating': ERROR,
      'react-hooks/incompatible-library': WARN,
      'react-hooks/preserve-manual-memoization': ERROR,
      'react-hooks/refs': ERROR,
      'react-hooks/set-state-in-effect': ERROR,
      'react-hooks/unsupported-syntax': WARN,
    },
  },
]

export default config
