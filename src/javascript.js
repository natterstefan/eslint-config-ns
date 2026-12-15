// @ts-check

import js from '@eslint/js'
import {
  createNodeResolver,
  flatConfigs as importXConfigs,
} from 'eslint-plugin-import-x'

import { ERROR, OFF } from './config.js'
import airbnb from './rules/airbnb.js'

/**
 * Airbnb bans `for…of` because transpiling it needed regenerator-runtime,
 * which current targets no longer do. The rest of its list stays.
 *
 * @type {import('eslint').Linter.RuleEntry}
 */
const restrictedSyntax = (() => {
  const entry = airbnb.find(block => block.rules?.['no-restricted-syntax'])
    ?.rules?.['no-restricted-syntax']
  if (!Array.isArray(entry)) return ERROR
  const [severity, ...selectors] = entry
  return [
    severity,
    ...selectors.filter(
      selector =>
        typeof selector !== 'object' ||
        selector === null ||
        !('selector' in selector) ||
        selector.selector !== 'ForOfStatement',
    ),
  ]
})()

/**
 * Options of `no-unused-expressions`, shared with its TypeScript replacement.
 * Short-circuit evaluations such as `ready && start()` are allowed.
 */
export const unusedExpressions = {
  allowShortCircuit: true,
  allowTernary: false,
  allowTaggedTemplates: false,
}

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  js.configs.recommended,
  ...airbnb,
  // https://www.npmjs.com/package/eslint-plugin-import-x
  importXConfigs.recommended,
  {
    settings: {
      // resolves extensionless imports of these files, as Airbnb did
      'import-x/resolver-next': [
        createNodeResolver({
          extensions: ['.mjs', '.js', '.jsx', '.json', '.cjs'],
        }),
      ],
    },
    rules: {
      // general ESLint rules
      'class-methods-use-this': OFF,
      'no-case-declarations': OFF,
      'no-continue': OFF,
      'no-restricted-syntax': restrictedSyntax,
      // function declarations are hoisted, so calling one above it is safe
      'no-use-before-define': [
        ERROR,
        { functions: false, classes: true, variables: true },
      ],
      'no-plusplus': OFF,
      'no-underscore-dangle': OFF, // e.g. __DEV__
      'no-unused-expressions': [ERROR, unusedExpressions],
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
      // Airbnb's list, extended to TypeScript and ES module files and to
      // the config files of current tools
      'import-x/no-extraneous-dependencies': [
        ERROR,
        {
          devDependencies: [
            'test/**',
            'tests/**',
            'spec/**',
            '**/__tests__/**',
            '**/__mocks__/**',
            'test.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
            'test-*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
            '**/*{.,_}{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
            '**/*.stories.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
            '**/.storybook/**',
            '**/{eslint,prettier,jest,vitest,vite,webpack,rollup,next,playwright}.config.{js,mjs,cjs,ts,mts,cts}',
            '**/{webpack,rollup}.config.*.{js,mjs,cjs,ts,mts,cts}',
            '**/jest.setup.{js,mjs,cjs,ts,mts,cts}',
            '**/vue.config.js',
            '**/gulpfile.js',
            '**/gulpfile.*.js',
            '**/Gruntfile{,.js}',
            '**/protractor.conf.js',
            '**/protractor.conf.*.js',
            '**/karma.conf.js',
            '**/.eslintrc.js',
          ],
          optionalDependencies: false,
        },
      ],
    },
  },
]

export default config
