# eslint-config-ns

[![npm version](https://img.shields.io/npm/v/eslint-config-ns)](https://www.npmjs.com/package/eslint-config-ns)
[![GitHub issues](https://img.shields.io/github/issues/natterstefan/eslint-config-ns)](https://github.com/natterstefan/eslint-config-ns/issues)
[![GitHub stars](https://img.shields.io/github/stars/natterstefan/eslint-config-ns)](https://github.com/natterstefan/eslint-config-ns/stargazers)
[![GitHub license](https://img.shields.io/github/license/natterstefan/eslint-config-ns)](https://github.com/natterstefan/eslint-config-ns/blob/main/LICENSE)

![natterstefan/eslint-config-ns](./assets/github.png)

A comprehensive ESLint configuration for modern JavaScript and TypeScript
projects, with support for React, Next.js, Jest, and Storybook. This package
uses the new ESLint flat config format.

## Features

- 📏 **Modern ESLint Configuration**: Uses the new ESLint flat config format
- ⚛️ **React Support**: Includes rules for React and React Hooks
- 📘 **TypeScript Support**: Comprehensive TypeScript rules
- 🧪 **Testing**: Jest configuration included
- 📚 **Storybook**: Storybook linting rules
- ⚡ **Next.js**: Support for Next.js projects
- 🎨 **Prettier Integration**: Works seamlessly with Prettier

## Getting Started

1. Install the required dependencies:

```bash
# npm
npm install --save-dev eslint eslint-config-ns prettier

# yarn
yarn add --dev eslint eslint-config-ns prettier

# pnpm
pnpm add --save-dev eslint eslint-config-ns prettier
```

1. Create an `eslint.config.mjs` file in your project root:

```javascript
// eslint.config.mjs
// @ts-check

import { getPresets } from 'eslint-config-ns'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
export default await getPresets(
  // Base config
  'typescript', // or use 'javascript' for JS-only projects

  // Optional extensions based on your project needs
  'react',
  'jest',
  'prettier',
  // 'next', // Uncomment if using Next.js
  // 'storybook', // Uncomment if using Storybook
)
```

1. Add
   [globals](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables)
   (like browser or Node.js APIs) if you need them:

```javascript
// eslint.config.mjs
// @ts-check

import globals from 'globals'
import { getPresets } from 'eslint-config-ns'

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
export default [
  ...(await getPresets('typescript', 'react', 'jest', 'prettier')),
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
]
```

### Prettier and TypeScript

1. To set up Prettier, add to your `package.json`:

```json
{
  "prettier": "eslint-config-ns/prettier.config.js"
}
```

1. If you use TypeScript, you can extend the provided tsconfig:

```json
{
  "extends": "eslint-config-ns/tsconfig.json"
}
```

## Usage

Pass the names of the presets you need to `getPresets`, as shown in
[Getting Started](#getting-started) above.

### Available Presets

- `graphql` - checks `.graphql` and `.gql` documents against your schema with
  [@graphql-eslint](https://www.npmjs.com/package/@graphql-eslint/eslint-plugin)
  (must be installed, see below)
- `javascript` - ESLint's recommended rules, the non-formatting rules of
  Airbnb's base config and
  [eslint-plugin-import-x](https://www.npmjs.com/package/eslint-plugin-import-x)
- `jest` - Jest rules, applied only to `*.test.*`, `*.spec.*` and `__tests__/**`
  files
- `next` - Next.js rules from
  [eslint-config-next](https://www.npmjs.com/package/eslint-config-next) (must
  be installed, see below)
- `prettier` - turns off rules that conflict with Prettier (`getPresets` always
  applies it last)
- `react` -
  [@eslint-react](https://www.npmjs.com/package/@eslint-react/eslint-plugin),
  React Hooks rules (`rules-of-hooks`, `exhaustive-deps` and the Rules of React
  checks that find bugs without the compiler, e.g. `immutability`, `purity`,
  `static-components`) and
  [jsx-a11y-x](https://www.npmjs.com/package/eslint-plugin-jsx-a11y-x) rules
- `react-compiler` - optional, with `react`: the React Compiler rules of
  [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)
  that mainly serve the compiler or performance (`set-state-in-effect`, `refs`,
  `preserve-manual-memoization`, `incompatible-library`, `unsupported-syntax`,
  `config`, `gating`). Turn it on in projects that use the React Compiler or
  want to get ready for it
- `storybook` - Storybook rules
- `stylistic` - optional formatting rules for projects without Prettier: the
  formatting rules of Airbnb's base config on
  [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin).
  Use either `stylistic` or `prettier`, not both
- `typescript` - TypeScript rules (includes JavaScript rules); needs no type
  information, so no `tsconfig.json` setup is required

## Configuration Examples

### Basic JavaScript Project

```javascript
// eslint.config.mjs
import { getPresets } from 'eslint-config-ns'

export default await getPresets('javascript', 'prettier')
```

### React TypeScript Project

```javascript
// eslint.config.mjs
import { getPresets } from 'eslint-config-ns'

export default await getPresets(
  'typescript', // includes JavaScript rules
  'react',
  'prettier',
)
```

### Next.js Project

The `next` preset loads `eslint-config-next`, which is an optional peer
dependency. Install it next to `next`:

```bash
npm install --save-dev eslint-config-next
```

```javascript
// eslint.config.mjs
import { getPresets } from 'eslint-config-ns'

export default await getPresets('typescript', 'react', 'next', 'prettier')
```

### GraphQL Project

The `graphql` preset lints GraphQL documents (`.graphql` and `.gql` files). It
needs `@graphql-eslint/eslint-plugin` and `graphql`, both optional peer
dependencies:

```bash
npm install --save-dev @graphql-eslint/eslint-plugin graphql
```

```js
// eslint.config.js
import { getPresets } from 'eslint-config-ns'

export default await getPresets('typescript', 'react', 'graphql', 'prettier')
```

The preset sets no schema. `@graphql-eslint` reads it from your project's
[graphql-config](https://the-guild.dev/graphql/config/docs) file, the same file
that codegen and the GraphQL editor extensions read:

```ts
// graphql.config.ts
import type { IGraphQLConfig } from 'graphql-config'

const config: IGraphQLConfig = {
  schema: 'graphql/schema.json',
  documents: 'src/**/*.graphql',
}

export default config
```

A project with several schemas lists each as one of `projects` in that file.

The preset turns on `@graphql-eslint`'s `operations-recommended` rules
(including GraphQL's own validation rules) without `naming-convention` and
`selection-set-depth`, warns on deprecated fields and requires `id` in every
selection whose type has one, which normalising caches such as Apollo's need.

### Full-Featured Project

```javascript
// eslint.config.mjs
import { getPresets } from 'eslint-config-ns'

export default await getPresets(
  'typescript',
  'react',
  'jest',
  'storybook',
  'next',
  'prettier',
)
```

### Custom Rules

You can add your own custom rules by spreading the presets and adding your
configuration:

```javascript
// eslint.config.mjs
import { getPresets } from 'eslint-config-ns'

export default [
  ...(await getPresets('typescript', 'react', 'prettier')),
  {
    // Your custom rules
    rules: {
      'no-console': 'warn',
      // Add any other custom rules
    },
  },
]
```

## IDE Integration

### VSCode Integration

1. Install the following extensions:

- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

1. Add the following to your VSCode settings (`.vscode/settings.json`):

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "always"
  },
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

### CI Integration

To validate your code in a CI pipeline, add the following to your
`package.json`:

```json
{
  "scripts": {
    "lint": "eslint . && prettier . --check"
  }
}
```

## Requirements

- Node.js `^22.18.0 || >=24`
- ESLint `^9.39.0 || ^10.0.0`
- Optional peer dependencies, only for the presets that need them:
  - `@graphql-eslint/eslint-plugin` `^5.0.0` and `graphql` `^16.0.0 || ^17.0.0`
    (`graphql` preset)
  - `eslint-config-next` `^16.0.0` (`next` preset)
  - `prettier` `>=3.0.0` (`prettier.config.js`)
  - `typescript` `>=5.0.0 <6.1.0` (`typescript` preset)

## Migrating from v5

- **One package**: `eslint-config-ns-base`, `eslint-config-ns-ts-base` and
  `eslint-config-ns-ts` are merged into `eslint-config-ns`. Uninstall them and
  use `getPresets(...)` in an `eslint.config.mjs` (flat config) as shown above.
  `.eslintrc*` files are no longer supported.
- **Node.js and ESLint**: Node.js `^22.18.0 || >=24` and ESLint
  `^9.39.0 || ^10.0.0` are required.
- **Imports**: `eslint-plugin-import` is replaced by `eslint-plugin-import-x`.
  Rename `import/` to `import-x/` in `eslint-disable` comments and rule
  overrides, e.g. `import/no-unresolved` → `import-x/no-unresolved`.
- **React**: `eslint-plugin-react` is replaced by `@eslint-react/eslint-plugin`
  (rule IDs `@eslint-react/*`), and `eslint-plugin-jsx-a11y` by
  `eslint-plugin-jsx-a11y-x` (rule IDs `jsx-a11y-x/*`). These custom React rules
  have no `@eslint-react` equivalent and are gone:
  `react/jsx-curly-brace-presence`, `react/jsx-filename-extension`,
  `react/jsx-props-no-spreading`, `react/sort-comp`,
  `react/function-component-definition`, `react/prop-types`,
  `react/require-default-props`. Of the rules `eslint-plugin-react-hooks` 7
  adds, the ones that mainly serve the React Compiler are in the opt-in
  `react-compiler` preset.
- **Jest**: the `jest` preset applies only to `*.test.*`, `*.spec.*` and
  `__tests__/**` files.
- **Next.js**: the `next` preset needs `eslint-config-next` instead of `next` as
  peer dependency. Remove your own `settings.react.version: "detect"`: the
  preset sets the installed React version, because `"detect"` crashes
  `eslint-plugin-react` on ESLint 10.
- **TypeScript**: `@typescript-eslint/no-empty-interface` is replaced by
  `@typescript-eslint/no-empty-object-type`.

## Airbnb rules

The `javascript` preset contains rule settings copied from
[eslint-config-airbnb-base](https://github.com/airbnb/javascript/tree/master/packages/eslint-config-airbnb-base)
15.0.0 (MIT License, Copyright (c) 2012 Airbnb), without formatting rules and
without rules ESLint has deprecated. The full license text is in
[src/rules/airbnb.js](src/rules/airbnb.js).

The `javascript` preset relaxes three of these rules: `no-use-before-define`
allows calling a function declared further down, `no-continue` is off, and
`no-restricted-syntax` allows `for…of` (`for…in`, labels and `with` stay
banned).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Other Configs

- <https://github.com/molindo/eslint-config-molindo>

## LICENSE

[MIT](LICENSE)

<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center">
        <a href="https://github.com/natterstefan">
          <img width="150" height="150" src="https://github.com/natterstefan.png?v=3&s=150">
          </br>
          Stefan Natter
        </a>
        <div>
          <a href="https://twitter.com/natterstefan">
            <img src="https://img.shields.io/twitter/follow/natterstefan.svg?style=social&label=Follow" />
          </a>
        </div>
      </td>
    </tr>
  <tbody>
</table>
<!-- markdownlint-enable -->
<!-- prettier-ignore-end -->
