// @ts-check

import jest from 'eslint-plugin-jest'

import { ERROR, WARN } from './config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    files: [
      '**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
      '**/__tests__/**',
    ],
    plugins: { jest },
    languageOptions: { globals: jest.environments.globals.globals },
    settings: { jest: { version: 'detect' } },
    rules: {
      ...jest.configs['flat/style'].rules,

      // rules for https://www.npmjs.com/package/eslint-plugin-jest
      'jest/consistent-test-it': [ERROR, { fn: 'it', withinDescribe: 'it' }],
      'jest/expect-expect': ERROR,
      'jest/no-disabled-tests': WARN,
      'jest/no-focused-tests': WARN,
      'jest/no-identical-title': ERROR,
      'jest/no-large-snapshots': [WARN, { maxSize: 300 }],
      'jest/prefer-strict-equal': ERROR,
      'jest/prefer-to-have-length': ERROR,
      'jest/valid-expect': ERROR,
    },
  },
]

export default config
