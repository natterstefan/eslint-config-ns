// @ts-check

import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import { flatConfigs as importXConfigs } from 'eslint-plugin-import-x'
import { configs as tseslintConfigs } from 'typescript-eslint'

import javascript, { unusedExpressions } from './javascript.js'
import { ERROR, OFF, typescriptFiles } from './config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  ...javascript,
  ...tseslintConfigs.recommended,
  importXConfigs.typescript,
  {
    files: typescriptFiles,
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
    rules: {
      /**
       * Typescript Rules
       * @see https://www.npmjs.com/package/typescript-eslint
       */
      /**
       * [no-shadow] False positive on `export enum X` declaration
       *
       * @see https://github.com/typescript-eslint/typescript-eslint/issues/2471#issuecomment-696609988
       */
      'no-shadow': OFF, // replaced by ts-eslint rule below
      '@typescript-eslint/no-shadow': ERROR,

      // typescript-eslint replaces the core rule, keep its options
      'no-unused-expressions': OFF,
      '@typescript-eslint/no-unused-expressions': [ERROR, unusedExpressions],

      // NOTE: disable the base rule as it can report incorrect errors
      // https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/no-use-before-define.md
      'no-use-before-define': OFF,
      // function declarations are hoisted, so calling one above it is safe
      '@typescript-eslint/no-use-before-define': [
        ERROR,
        { functions: false, classes: true, variables: true },
      ],

      // the core rules report constructors with parameter properties
      'no-useless-constructor': OFF,
      '@typescript-eslint/no-useless-constructor': ERROR,
      'no-empty-function': OFF,
      '@typescript-eslint/no-empty-function': [
        ERROR,
        { allow: ['arrowFunctions', 'functions', 'methods'] },
      ],

      // allow to use _ as prefix for unused arguments to functions, in order to implement interfaces
      '@typescript-eslint/no-unused-vars': [
        ERROR,
        { argsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],

      // prefix interfaces with `I`, e.g. `IComponentProps`
      // @see https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/naming-convention.md#enforce-that-interface-names-do-not-begin-with-an-i
      '@typescript-eslint/naming-convention': [
        ERROR,
        {
          selector: 'interface',
          format: ['PascalCase'],
          leadingUnderscore: 'allow',
          custom: { regex: '^I[A-Z]', match: true },
          // global interfaces a project augments keep their own names
          filter: {
            regex:
              '^(Window|Document|Navigator|HTMLElement|ProcessEnv|ImportMeta|ImportMetaEnv|IntrinsicElements|CSSProperties|Global)$',
            match: false,
          },
        },
      ],

      /**
       * Can be configured in the tsconfig.json instead
       * @see https://github.com/typescript-eslint/typescript-eslint/blob/main/packages/eslint-plugin/docs/rules/explicit-module-boundary-types.md
       */
      '@typescript-eslint/explicit-module-boundary-types': OFF,

      /**
       * e.g. allow extending DefaultRootState and other vendor interfaces
       */
      '@typescript-eslint/no-empty-object-type': [
        ERROR,
        { allowInterfaces: 'with-single-extends' },
      ],

      // other typescript rules ideally checked by tsconfig.js
      '@typescript-eslint/no-explicit-any': OFF,
      '@typescript-eslint/explicit-function-return-type': OFF,
    },
  },
]

export default config
