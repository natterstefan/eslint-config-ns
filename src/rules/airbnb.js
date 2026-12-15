// @ts-check

/**
 * Rule settings of eslint-config-airbnb-base@15.0.0
 * (https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb-base).
 *
 * Only rules that exist in ESLint and are not deprecated are kept. Formatting
 * rules (left to Prettier) are left out, and `import/*` rules are renamed to
 * `import-x/*`. Rules Airbnb turns off are kept only where they disable a rule
 * of a recommended config.
 *
 * The `no-restricted-globals` list contains the globals of
 * confusing-browser-globals@1.0.11 (MIT, Copyright (c) 2015-present,
 * Facebook, Inc.).
 *
 * MIT License
 *
 * Copyright (c) 2012 Airbnb
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { importX } from 'eslint-plugin-import-x'

import { ERROR, OFF, WARN } from '../config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    name: 'eslint-config-ns/airbnb',
    plugins: {
      'import-x': importX,
    },
    rules: {
      // Best practices (rules/best-practices.js)
      'array-callback-return': [ERROR, { allowImplicit: true }],
      'block-scoped-var': ERROR,
      'class-methods-use-this': [ERROR, { exceptMethods: [] }],
      'consistent-return': ERROR,
      'default-case': [ERROR, { commentPattern: '^no default$' }],
      'default-case-last': ERROR,
      'default-param-last': ERROR,
      'dot-notation': [ERROR, { allowKeywords: true }],
      eqeqeq: [ERROR, 'always', { null: 'ignore' }],
      'grouped-accessor-pairs': ERROR,
      'guard-for-in': ERROR,
      'max-classes-per-file': [ERROR, 1],
      'no-alert': WARN,
      'no-caller': ERROR,
      'no-case-declarations': ERROR,
      'no-constructor-return': ERROR,
      'no-else-return': [ERROR, { allowElseIf: false }],
      'no-empty-function': [
        ERROR,
        { allow: ['arrowFunctions', 'functions', 'methods'] },
      ],
      'no-empty-pattern': ERROR,
      'no-eval': ERROR,
      'no-extend-native': ERROR,
      'no-extra-bind': ERROR,
      'no-extra-label': ERROR,
      'no-fallthrough': ERROR,
      'no-global-assign': [ERROR, { exceptions: [] }],
      'no-implied-eval': ERROR,
      'no-iterator': ERROR,
      'no-labels': [ERROR, { allowLoop: false, allowSwitch: false }],
      'no-lone-blocks': ERROR,
      'no-loop-func': ERROR,
      'no-multi-str': ERROR,
      'no-new': ERROR,
      'no-new-func': ERROR,
      'no-new-wrappers': ERROR,
      'no-nonoctal-decimal-escape': ERROR,
      'no-octal': ERROR,
      'no-octal-escape': ERROR,
      'no-param-reassign': [
        ERROR,
        {
          props: true,
          ignorePropertyModificationsFor: [
            'acc',
            'accumulator',
            'e',
            'ctx',
            'context',
            'req',
            'request',
            'res',
            'response',
            '$scope',
            'staticContext',
          ],
        },
      ],
      'no-proto': ERROR,
      'no-redeclare': ERROR,
      'no-restricted-properties': [
        ERROR,
        {
          object: 'arguments',
          property: 'callee',
          message: 'arguments.callee is deprecated',
        },
        {
          object: 'global',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'self',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'window',
          property: 'isFinite',
          message: 'Please use Number.isFinite instead',
        },
        {
          object: 'global',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          object: 'self',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          object: 'window',
          property: 'isNaN',
          message: 'Please use Number.isNaN instead',
        },
        {
          property: '__defineGetter__',
          message: 'Please use Object.defineProperty instead.',
        },
        {
          property: '__defineSetter__',
          message: 'Please use Object.defineProperty instead.',
        },
        {
          object: 'Math',
          property: 'pow',
          message: 'Use the exponentiation operator (**) instead.',
        },
      ],
      'no-return-assign': [ERROR, 'always'],
      'no-script-url': ERROR,
      'no-self-assign': [ERROR, { props: true }],
      'no-self-compare': ERROR,
      'no-sequences': ERROR,
      'no-throw-literal': ERROR,
      'no-unused-expressions': [
        ERROR,
        {
          allowShortCircuit: false,
          allowTernary: false,
          allowTaggedTemplates: false,
        },
      ],
      'no-unused-labels': ERROR,
      'no-useless-catch': ERROR,
      'no-useless-concat': ERROR,
      'no-useless-escape': ERROR,
      'no-useless-return': ERROR,
      'no-void': ERROR,
      'no-with': ERROR,
      'prefer-promise-reject-errors': [ERROR, { allowEmptyReject: true }],
      'prefer-regex-literals': [ERROR, { disallowRedundantWrapping: true }],
      radix: ERROR,
      'vars-on-top': ERROR,
      yoda: ERROR,

      // Possible errors (rules/errors.js)
      'for-direction': ERROR,
      'getter-return': [ERROR, { allowImplicit: true }],
      'no-async-promise-executor': ERROR,
      'no-await-in-loop': ERROR,
      'no-compare-neg-zero': ERROR,
      'no-cond-assign': [ERROR, 'always'],
      'no-console': WARN,
      'no-constant-condition': WARN,
      'no-control-regex': ERROR,
      'no-debugger': ERROR,
      'no-dupe-args': ERROR,
      'no-dupe-else-if': ERROR,
      'no-dupe-keys': ERROR,
      'no-duplicate-case': ERROR,
      'no-empty': ERROR,
      'no-empty-character-class': ERROR,
      'no-ex-assign': ERROR,
      'no-extra-boolean-cast': ERROR,
      'no-func-assign': ERROR,
      'no-import-assign': ERROR,
      'no-inner-declarations': ERROR,
      'no-invalid-regexp': ERROR,
      'no-irregular-whitespace': ERROR,
      'no-loss-of-precision': ERROR,
      'no-misleading-character-class': ERROR,
      'no-obj-calls': ERROR,
      'no-promise-executor-return': ERROR,
      'no-prototype-builtins': ERROR,
      'no-regex-spaces': ERROR,
      'no-setter-return': ERROR,
      'no-sparse-arrays': ERROR,
      'no-template-curly-in-string': ERROR,
      'no-unreachable': ERROR,
      'no-unreachable-loop': [ERROR, { ignore: [] }],
      'no-unsafe-finally': ERROR,
      'no-unsafe-negation': ERROR,
      'no-unsafe-optional-chaining': [
        ERROR,
        { disallowArithmeticOperators: true },
      ],
      'no-unused-private-class-members': OFF,
      'no-useless-backreference': ERROR,
      'use-isnan': ERROR,
      'valid-typeof': [ERROR, { requireStringLiterals: true }],

      // ECMAScript 6 (rules/es6.js)
      'arrow-body-style': [
        ERROR,
        'as-needed',
        { requireReturnForObjectLiteral: false },
      ],
      'constructor-super': ERROR,
      'no-class-assign': ERROR,
      'no-const-assign': ERROR,
      'no-dupe-class-members': ERROR,
      'no-restricted-exports': [
        ERROR,
        { restrictedNamedExports: ['default', 'then'] },
      ],
      'no-this-before-super': ERROR,
      'no-useless-computed-key': ERROR,
      'no-useless-constructor': ERROR,
      'no-useless-rename': [
        ERROR,
        {
          ignoreDestructuring: false,
          ignoreImport: false,
          ignoreExport: false,
        },
      ],
      'no-var': ERROR,
      'object-shorthand': [
        ERROR,
        'always',
        { ignoreConstructors: false, avoidQuotes: true },
      ],
      'prefer-arrow-callback': [
        ERROR,
        { allowNamedFunctions: false, allowUnboundThis: true },
      ],
      'prefer-const': [
        ERROR,
        { destructuring: 'any', ignoreReadBeforeAssign: true },
      ],
      'prefer-destructuring': [
        ERROR,
        {
          VariableDeclarator: { array: false, object: true },
          AssignmentExpression: { array: true, object: false },
        },
        { enforceForRenamedProperties: false },
      ],
      'prefer-numeric-literals': ERROR,
      'prefer-rest-params': ERROR,
      'prefer-spread': ERROR,
      'prefer-template': ERROR,
      'require-yield': ERROR,
      'symbol-description': ERROR,

      // Imports (eslint-plugin-import-x) (rules/imports.js)
      'import-x/no-unresolved': [
        ERROR,
        { commonjs: true, caseSensitive: true },
      ],
      'import-x/named': ERROR,
      'import-x/default': OFF,
      'import-x/namespace': OFF,
      'import-x/export': ERROR,
      'import-x/no-named-as-default': ERROR,
      'import-x/no-named-as-default-member': ERROR,
      'import-x/no-extraneous-dependencies': [
        ERROR,
        {
          devDependencies: [
            'test/**',
            'tests/**',
            'spec/**',
            '**/__tests__/**',
            '**/__mocks__/**',
            'test.{js,jsx}',
            'test-*.{js,jsx}',
            '**/*{.,_}{test,spec}.{js,jsx}',
            '**/jest.config.js',
            '**/jest.setup.js',
            '**/vue.config.js',
            '**/webpack.config.js',
            '**/webpack.config.*.js',
            '**/rollup.config.js',
            '**/rollup.config.*.js',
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
      'import-x/no-mutable-exports': ERROR,
      'import-x/no-amd': ERROR,
      'import-x/first': ERROR,
      'import-x/no-duplicates': ERROR,
      'import-x/extensions': [
        ERROR,
        'ignorePackages',
        { js: 'never', mjs: 'never', jsx: 'never' },
      ],
      'import-x/order': [
        ERROR,
        { groups: [['builtin', 'external', 'internal']] },
      ],
      'import-x/newline-after-import': ERROR,
      'import-x/prefer-default-export': ERROR,
      'import-x/no-absolute-path': ERROR,
      'import-x/no-dynamic-require': ERROR,
      'import-x/no-webpack-loader-syntax': ERROR,
      'import-x/no-named-default': ERROR,
      'import-x/no-self-import': ERROR,
      'import-x/no-cycle': [ERROR, { maxDepth: '∞' }],
      'import-x/no-useless-path-segments': [ERROR, { commonjs: true }],
      'import-x/no-import-module-exports': [ERROR, { exceptions: [] }],
      'import-x/no-relative-packages': ERROR,

      // Strict mode (rules/strict.js)
      strict: [ERROR, 'never'],

      // Style (rules/style.js)
      camelcase: [ERROR, { properties: 'never', ignoreDestructuring: false }],
      'func-names': WARN,
      'new-cap': [
        ERROR,
        {
          newIsCap: true,
          newIsCapExceptions: [],
          capIsNew: false,
          capIsNewExceptions: [
            'Immutable.Map',
            'Immutable.Set',
            'Immutable.List',
          ],
        },
      ],
      'no-array-constructor': ERROR,
      'no-bitwise': ERROR,
      'no-continue': ERROR,
      'no-lonely-if': ERROR,
      'no-multi-assign': [ERROR],
      'no-nested-ternary': ERROR,
      'no-plusplus': ERROR,
      'no-restricted-syntax': [
        ERROR,
        {
          selector: 'ForInStatement',
          message:
            'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.',
        },
        {
          selector: 'ForOfStatement',
          message:
            'iterators/generators require regenerator-runtime, which is too heavyweight for this guide to allow them. Separately, loops should be avoided in favor of array iterations.',
        },
        {
          selector: 'LabeledStatement',
          message:
            'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.',
        },
        {
          selector: 'WithStatement',
          message:
            '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
        },
      ],
      'no-underscore-dangle': [
        ERROR,
        {
          allow: [],
          allowAfterThis: false,
          allowAfterSuper: false,
          enforceInMethodNames: true,
        },
      ],
      'no-unneeded-ternary': [ERROR, { defaultAssignment: false }],
      'one-var': [ERROR, 'never'],
      'operator-assignment': [ERROR, 'always'],
      'prefer-exponentiation-operator': ERROR,
      'prefer-object-spread': ERROR,
      'unicode-bom': [ERROR, 'never'],

      // Variables (rules/variables.js)
      'no-delete-var': ERROR,
      'no-label-var': ERROR,
      'no-restricted-globals': [
        ERROR,
        {
          name: 'isFinite',
          message:
            'Use Number.isFinite instead https://github.com/airbnb/javascript#standard-library--isfinite',
        },
        {
          name: 'isNaN',
          message:
            'Use Number.isNaN instead https://github.com/airbnb/javascript#standard-library--isnan',
        },
        'addEventListener',
        'blur',
        'close',
        'closed',
        'confirm',
        'defaultStatus',
        'defaultstatus',
        'event',
        'external',
        'find',
        'focus',
        'frameElement',
        'frames',
        'history',
        'innerHeight',
        'innerWidth',
        'length',
        'location',
        'locationbar',
        'menubar',
        'moveBy',
        'moveTo',
        'name',
        'onblur',
        'onerror',
        'onfocus',
        'onload',
        'onresize',
        'onunload',
        'open',
        'opener',
        'opera',
        'outerHeight',
        'outerWidth',
        'pageXOffset',
        'pageYOffset',
        'parent',
        'print',
        'removeEventListener',
        'resizeBy',
        'resizeTo',
        'screen',
        'screenLeft',
        'screenTop',
        'screenX',
        'screenY',
        'scroll',
        'scrollbars',
        'scrollBy',
        'scrollTo',
        'scrollX',
        'scrollY',
        'self',
        'status',
        'statusbar',
        'stop',
        'toolbar',
        'top',
      ],
      'no-shadow': ERROR,
      'no-shadow-restricted-names': ERROR,
      'no-undef': ERROR,
      'no-undef-init': ERROR,
      'no-unused-vars': [
        ERROR,
        { vars: 'all', args: 'after-used', ignoreRestSiblings: true },
      ],
      'no-use-before-define': [
        ERROR,
        { functions: true, classes: true, variables: true },
      ],
    },
  },
]

export default config
