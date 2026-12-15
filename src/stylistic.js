// @ts-check

/**
 * Optional formatting rules for projects that do not use Prettier.
 *
 * The rule settings are the formatting rules of eslint-config-airbnb-base@15.0.0
 * (https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb-base),
 * moved from the deprecated core rules to their @stylistic/eslint-plugin
 * equivalents. Rules that @stylistic/eslint-plugin deprecates itself are left
 * out. `@stylistic/no-confusing-arrow` keeps the setting of earlier
 * versions of this config.
 *
 * Do not combine this preset with the `prettier` preset: Prettier formats the
 * code and `prettier` turns these rules off again.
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

import stylistic from '@stylistic/eslint-plugin'

import { ERROR } from './config.js'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    name: 'eslint-config-ns/stylistic',
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/arrow-parens': [ERROR, 'always'],
      '@stylistic/arrow-spacing': [ERROR, { before: true, after: true }],
      '@stylistic/block-spacing': [ERROR, 'always'],
      '@stylistic/brace-style': [ERROR, '1tbs', { allowSingleLine: true }],
      '@stylistic/comma-dangle': [
        ERROR,
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'always-multiline',
        },
      ],
      '@stylistic/comma-spacing': [ERROR, { before: false, after: true }],
      '@stylistic/comma-style': [
        ERROR,
        'last',
        {
          exceptions: {
            ArrayExpression: false,
            ArrayPattern: false,
            ArrowFunctionExpression: false,
            CallExpression: false,
            FunctionDeclaration: false,
            FunctionExpression: false,
            ImportDeclaration: false,
            ObjectExpression: false,
            ObjectPattern: false,
            VariableDeclaration: false,
            NewExpression: false,
          },
        },
      ],
      '@stylistic/computed-property-spacing': [ERROR, 'never'],
      '@stylistic/dot-location': [ERROR, 'property'],
      '@stylistic/eol-last': [ERROR, 'always'],
      '@stylistic/function-call-spacing': [ERROR, 'never'],
      '@stylistic/generator-star-spacing': [
        ERROR,
        { before: false, after: true },
      ],
      '@stylistic/implicit-arrow-linebreak': [ERROR, 'beside'],
      '@stylistic/indent': [
        ERROR,
        2,
        {
          SwitchCase: 1,
          VariableDeclarator: 1,
          outerIIFEBody: 1,
          FunctionDeclaration: { parameters: 1, body: 1 },
          FunctionExpression: { parameters: 1, body: 1 },
          CallExpression: { arguments: 1 },
          ArrayExpression: 1,
          ObjectExpression: 1,
          ImportDeclaration: 1,
          flatTernaryExpressions: false,
          ignoredNodes: [
            'JSXElement',
            'JSXElement > *',
            'JSXAttribute',
            'JSXIdentifier',
            'JSXNamespacedName',
            'JSXMemberExpression',
            'JSXSpreadAttribute',
            'JSXExpressionContainer',
            'JSXOpeningElement',
            'JSXClosingElement',
            'JSXFragment',
            'JSXOpeningFragment',
            'JSXClosingFragment',
            'JSXText',
            'JSXEmptyExpression',
            'JSXSpreadChild',
          ],
          ignoreComments: false,
        },
      ],
      '@stylistic/key-spacing': [
        ERROR,
        { beforeColon: false, afterColon: true },
      ],
      '@stylistic/keyword-spacing': [
        ERROR,
        {
          before: true,
          after: true,
          overrides: {
            return: { after: true },
            throw: { after: true },
            case: { after: true },
          },
        },
      ],
      '@stylistic/linebreak-style': [ERROR, 'unix'],
      '@stylistic/lines-between-class-members': [
        ERROR,
        'always',
        { exceptAfterSingleLine: false },
      ],
      '@stylistic/max-len': [
        ERROR,
        100,
        2,
        {
          ignoreUrls: true,
          ignoreComments: false,
          ignoreRegExpLiterals: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
        },
      ],
      '@stylistic/new-parens': ERROR,
      '@stylistic/newline-per-chained-call': [
        ERROR,
        { ignoreChainWithDepth: 4 },
      ],
      '@stylistic/no-confusing-arrow': [ERROR, { allowParens: false }],
      '@stylistic/no-extra-semi': ERROR,
      '@stylistic/no-floating-decimal': ERROR,
      '@stylistic/no-mixed-operators': [
        ERROR,
        {
          groups: [
            ['%', '**'],
            ['%', '+'],
            ['%', '-'],
            ['%', '*'],
            ['%', '/'],
            ['/', '*'],
            ['&', '|', '<<', '>>', '>>>'],
            ['==', '!=', '===', '!=='],
            ['&&', '||'],
          ],
          allowSamePrecedence: false,
        },
      ],
      '@stylistic/no-mixed-spaces-and-tabs': ERROR,
      '@stylistic/no-multi-spaces': [ERROR, { ignoreEOLComments: false }],
      '@stylistic/no-multiple-empty-lines': [
        ERROR,
        { max: 1, maxBOF: 0, maxEOF: 0 },
      ],
      '@stylistic/no-tabs': ERROR,
      '@stylistic/no-trailing-spaces': [
        ERROR,
        { skipBlankLines: false, ignoreComments: false },
      ],
      '@stylistic/no-whitespace-before-property': ERROR,
      '@stylistic/nonblock-statement-body-position': [
        ERROR,
        'beside',
        { overrides: {} },
      ],
      '@stylistic/one-var-declaration-per-line': [ERROR, 'always'],
      '@stylistic/operator-linebreak': [
        ERROR,
        'before',
        { overrides: { '=': 'none' } },
      ],
      '@stylistic/padded-blocks': [
        ERROR,
        { blocks: 'never', classes: 'never', switches: 'never' },
        { allowSingleLineBlocks: true },
      ],
      '@stylistic/quote-props': [
        ERROR,
        'as-needed',
        { keywords: false, unnecessary: true, numbers: false },
      ],
      '@stylistic/quotes': [ERROR, 'single', { avoidEscape: true }],
      '@stylistic/rest-spread-spacing': [ERROR, 'never'],
      '@stylistic/semi': [ERROR, 'always'],
      '@stylistic/semi-spacing': [ERROR, { before: false, after: true }],
      '@stylistic/semi-style': [ERROR, 'last'],
      '@stylistic/space-before-blocks': ERROR,
      '@stylistic/space-before-function-paren': [
        ERROR,
        { anonymous: 'always', named: 'never', asyncArrow: 'always' },
      ],
      '@stylistic/space-in-parens': [ERROR, 'never'],
      '@stylistic/space-infix-ops': ERROR,
      '@stylistic/space-unary-ops': [
        ERROR,
        { words: true, nonwords: false, overrides: {} },
      ],
      '@stylistic/spaced-comment': [
        ERROR,
        'always',
        {
          line: { exceptions: ['-', '+'], markers: ['=', '!', '/'] },
          block: {
            exceptions: ['-', '+'],
            markers: ['=', '!', ':', '::'],
            balanced: true,
          },
        },
      ],
      '@stylistic/switch-colon-spacing': [
        ERROR,
        { after: true, before: false },
      ],
      '@stylistic/template-curly-spacing': ERROR,
      '@stylistic/template-tag-spacing': [ERROR, 'never'],
      '@stylistic/wrap-iife': [
        ERROR,
        'outside',
        { functionPrototypeMethods: false },
      ],
      '@stylistic/yield-star-spacing': [ERROR, 'after'],
    },
  },
]

export default config
