// @ts-check

import js from '@eslint/js'
import { flatConfigs as importXConfigs } from 'eslint-plugin-import-x'

import { ERROR, OFF } from './config.js'
import airbnb from './rules/airbnb.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  js.configs.recommended,
  ...airbnb,
  // https://www.npmjs.com/package/eslint-plugin-import-x
  importXConfigs.recommended,
  {
    rules: {
      // general ESLint rules
      'class-methods-use-this': OFF,
      'no-case-declarations': OFF,
      'no-confusing-arrow': [ERROR, { allowParens: false }],
      'no-plusplus': OFF,
      'no-underscore-dangle': OFF, // e.g. __DEV__
      'no-unused-expressions': [
        2,
        {
          // allow short circuit evaluations in your expressions
          allowShortCircuit: true,
        },
      ],
      'sort-imports': OFF,
      'sort-keys': OFF,

      // part of ESLint's recommended rules from ESLint 10 on
      'no-unassigned-vars': ERROR,
      'no-useless-assignment': ERROR,
      'preserve-caught-error': ERROR,

      // rules for https://github.com/un-ts/eslint-plugin-import-x
      'import-x/extensions': 0,
      'import-x/order': [
        ERROR,
        {
          'newlines-between': 'always',
          pathGroups: [
            {
              /**
               * This assumes, that the project is using local import aliases with
               * the following structure: `@/**` which resolves to e.g. `src/**`.
               */
              pattern: '@/**',
              group: 'external',
              position: 'after',
            },
          ],
        },
      ],
      'import-x/prefer-default-export': OFF,
    },
  },
]

export default config
