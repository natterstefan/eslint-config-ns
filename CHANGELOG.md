# eslint-config-ns Changelog

All notable changes to this project will be documented here. The format is based
on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/) and this project
adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## Unreleased

#### :wrench: Changed

* The `react` preset no longer turns on the `eslint-plugin-react-hooks` rules that mainly serve the React Compiler or performance (`set-state-in-effect`, `refs`, `preserve-manual-memoization`, `incompatible-library`, `unsupported-syntax`, `config`, `gating`). It keeps `rules-of-hooks`, `exhaustive-deps` and the checks that find bugs without the compiler (`error-boundaries`, `globals`, `immutability`, `purity`, `set-state-in-render`, `static-components`, `use-memo`)

#### :rocket: New Feature

* Optional `react-compiler` preset: the compiler and performance rules of `eslint-plugin-react-hooks` listed above, for projects that use the React Compiler or want to get ready for it

## v6.1.0 (2026-12-15)

#### :wrench: Changed

* Node.js `^22.18.0 || >=24` is required (was `^22.13.0 || >=24`), the minimum of `@graphql-eslint/eslint-plugin` 5; CI tests Node.js 22.18.0, 24 and 26

#### :rocket: New Feature

* Optional `graphql` preset: lints `.graphql` and `.gql` documents with `@graphql-eslint/eslint-plugin` (optional peer `^5.0.0`, with `graphql` `^16.0.0 || ^17.0.0`) against the schema in the project's graphql-config file. It replaces `eslint-plugin-graphql`, which has no flat config

## v6.0.0 (2026-12-15)

#### :boom: Breaking Change

* `eslint-config-ns-base`, `eslint-config-ns-ts-base` and `eslint-config-ns-ts` are merged into `eslint-config-ns`, which uses flat config only (`getPresets(...)`)
* Node.js `^22.13.0 || >=24` and ESLint `^9.39.0 || ^10.0.0` are required
* `eslint-plugin-import` is replaced by `eslint-plugin-import-x`: rule IDs change from `import/*` to `import-x/*`
* `eslint-plugin-react` is replaced by `@eslint-react/eslint-plugin`; dropped rules without equivalent: `react/jsx-curly-brace-presence`, `react/jsx-filename-extension`, `react/jsx-props-no-spreading`, `react/sort-comp`, `react/function-component-definition`, `react/prop-types`, `react/require-default-props` and the rest of `eslint-plugin-react`'s recommended set
* `eslint-plugin-jsx-a11y` is replaced by `eslint-plugin-jsx-a11y-x`: rule IDs change from `jsx-a11y/*` to `jsx-a11y-x/*`
* `eslint-plugin-react-hooks` 7: its recommended config includes the React Compiler rules
* The `jest` preset applies only to `*.test.*`, `*.spec.*` and `__tests__/**` files
* The `next` preset loads `eslint-config-next` (optional peer `^16.0.0`) directly instead of going through `@eslint/eslintrc`; `next` is no longer a peer dependency
* The `next` preset sets `settings.react.version` to the installed React version, because eslint-config-next's `"detect"` crashes `eslint-plugin-react` on ESLint 10: remove your own `settings.react.version: "detect"`
* The `next` preset no longer includes `eslint-config-next/typescript`: the `typescript` preset covers it, and `@typescript-eslint/no-unused-vars` and `@typescript-eslint/no-unused-expressions` stay errors instead of warnings
* `@typescript-eslint/no-empty-interface` is replaced by `@typescript-eslint/no-empty-object-type`
* `no-confusing-arrow` is no longer enabled (ESLint deprecated it as a formatting rule)
* `eslint-plugin-prettier` and `@eslint/eslintrc` are no longer dependencies
* `package.json` has an `exports` field: only `eslint-config-ns`, `eslint-config-ns/prettier.config.js`, `eslint-config-ns/tsconfig.json` and `eslint-config-ns/package.json` can be imported; deep imports such as `eslint-config-ns/src/react.js` no longer work
* The shipped `tsconfig.json` no longer sets `importHelpers` (set it in your project if you use `tslib`), and drops `noImplicitAny` and `strictNullChecks`, which `strict` already enables

#### :rocket: New Feature

* The `javascript` preset adds ESLint's recommended rules and the non-formatting rules of `eslint-config-airbnb-base@15.0.0`
* `no-unassigned-vars`, `no-useless-assignment` and `preserve-caught-error` are enabled
* Three Airbnb rules are relaxed: `no-use-before-define` (and its TypeScript version) allows calling a function declared further down, `no-continue` is off, and `no-restricted-syntax` no longer bans `for…of` (`for…in`, labels and `with` stay banned)
* The `react` preset lints `.jsx` files
* `getPresets` applies the `next` preset after the other presets and the `prettier` preset always last, whatever order the names are passed in, so Next.js exceptions hold and Prettier turns off the formatting rules of every other preset
* The `next` preset allows re-exporting a default in Next.js route files (`export { default } from './opengraph-image'` in `twitter-image.tsx`) and `next/font` imports such as `DM_Sans`
* The `next` preset parses JavaScript and TypeScript files with the `typescript-eslint` parser instead of eslint-config-next's Babel parser, and shares this package's `@typescript-eslint` and `react-hooks` plugins with eslint-config-next, so a different plugin version in the project does not fail with `Cannot redefine plugin`
* TypeScript 6.0 is supported (optional peer `>=5.0.0 <6.1.0`); `prettier`, `typescript` and `eslint-config-next` are optional peer dependencies
* New optional `stylistic` preset: Airbnb's formatting rules on `@stylistic/eslint-plugin` (^6.0.1), for projects without Prettier
* Dependencies updated: `typescript-eslint` 8.74, `eslint-plugin-jest` 29, `eslint-plugin-storybook` 11, `eslint-config-prettier` 10.1.9
* CI tests Node.js 22.13.0, 24 and 26 with ESLint 9.39.5 and the latest ESLint 10

#### :bug: Bug Fix

* The `typescript` preset accepts augmented global interfaces (`interface Window`) without the `I` prefix

## v5.0.0 (2023-08-07)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`, `eslint-config-ns`
  * `node` requirement update: "^22.x || ^24.x"

## v4.0.0 (2023-07-31)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`, `eslint-config-ns`
  * [#148](https://github.com/natterstefan/eslint-config-ns/pull/148) feat: updated all dependencies to latest version (incl. ESLint and Prettier@3) ([@natterstefan](https://github.com/natterstefan))
  * [#147](https://github.com/natterstefan/eslint-config-ns/pull/147) feat: updated min. required node version >=18 ([@natterstefan](https://github.com/natterstefan))

## v3.5.0 (2022-10-26)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`, `eslint-config-ns`
  * [#99](https://github.com/natterstefan/eslint-config-ns/pull/99) feat: added support for node 18 ([@natterstefan](https://github.com/natterstefan))

## v3.4.0 (2022-10-23)

#### :rocket: New Feature

* `eslint-config-ns-ts`, `eslint-config-ns`
  * [#97](https://github.com/natterstefan/eslint-config-ns/pull/97) feat: added storybook ESLint config ([@natterstefan](https://github.com/natterstefan))
* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`, `eslint-config-ns`
  * [#96](https://github.com/natterstefan/eslint-config-ns/pull/96) feat: updated (dev|peer)Dependencies to latest supported version ([@natterstefan](https://github.com/natterstefan))
  * [#70](https://github.com/natterstefan/eslint-config-ns/pull/70) feat: added next config to eslint-config-ns-ts with Next.js example ([@natterstefan](https://github.com/natterstefan))

## v3.3.0 (2022-08-15)

#### :rocket: New Feature

* `eslint-config-ns-ts-base`, `eslint-config-ns`
  * [#68](https://github.com/natterstefan/eslint-config-ns/pull/68) feat: added missing dependencies to eslint-config-ns and eslint-config-ns-ts-base ([@natterstefan](https://github.com/natterstefan))

## v3.2.1 (2022-08-15)

#### :bug: Bug Fix

* fix: added missing files

## v3.2.0 (2022-08-15)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`,
  `eslint-config-ns`
  * [#67](https://github.com/natterstefan/eslint-config-ns/pull/67) feat: ship
    with dependencies (eslint config and plugins) included
    ([@natterstefan](https://github.com/natterstefan))

#### Committers: 1

* Stefan Natter ([@natterstefan](https://github.com/natterstefan))

## v3.1.0 (2022-08-15)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`,
  `eslint-config-ns`, `example-js-react`, `example-ts-react`, `example-ts`
  * [#61](https://github.com/natterstefan/eslint-config-ns/pull/61) feat:
    updated (dev|peer)Dependencies
    ([@natterstefan](https://github.com/natterstefan))

#### :bug: Bug Fix

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`,
  `eslint-config-ns`
  * [#60](https://github.com/natterstefan/eslint-config-ns/pull/60) fix:
    eslint-config-ns-base extends eslint-config-airbnb-base (not
    eslint-config-airbnb) ([@natterstefan](https://github.com/natterstefan))

#### Committers: 1

* Stefan Natter ([@natterstefan](https://github.com/natterstefan))

## v3.0.0 (2022-02-27)

#### :rocket: New Feature

* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`,
  `eslint-config-ns`, `example-ts-react`
  * [#53](https://github.com/natterstefan/eslint-config-ns/pull/53) feat:
    updated dependencies and fixed extending rules in eslint-config-ns-ts-base
    ([@natterstefan](https://github.com/natterstefan))
* `eslint-config-ns-base`, `eslint-config-ns-ts-base`, `eslint-config-ns-ts`,
  `eslint-config-ns`, `example-js-react`, `example-js`, `example-ts-react`,
  `example-ts`
  * [#51](https://github.com/natterstefan/eslint-config-ns/pull/51) feat:
    created new base packages, including rules file for base, jest, and react
    settings ([@natterstefan](https://github.com/natterstefan))
* `eslint-config-ns-ts`, `eslint-config-ns`
  * [#49](https://github.com/natterstefan/eslint-config-ns/pull/49) feat:
    updated (peer)Dependencies of all configs
    ([@natterstefan](https://github.com/natterstefan))

#### Committers: 1

* Stefan Natter ([@natterstefan](https://github.com/natterstefan))

## v2.0.0 (2022-01-28)

#### :rocket: New Feature

* `eslint-config-ns-ts`, `eslint-config-ns`, `example-app-ts`, `example-app`
  * [#46](https://github.com/natterstefan/eslint-config-ns/pull/46) feat:
    updated all linter packages to latest version (js and ts config), which
    enables latest available rules
    ([@natterstefan](https://github.com/natterstefan))

### Breaking

* min. required node version is `^14.17.x`
* updated ESLint to `^8.7.x` and Prettier to `^2.5.1`
* replaced `babel-eslint` with `@babel/eslint-parser`

## v1.6.1 (2021-04-04)

#### :bug: Bug Fix

* `eslint-config-ns-ts`
  * [#31](https://github.com/natterstefan/eslint-config-ns/pull/31) fix: added
    eslint-import-resolver-typescript (for path & baseUrl)
    ([@natterstefan](https://github.com/natterstefan))

## v1.6.0 (2021-04-03)

#### :rocket: New Feature

* `eslint-config-ns`, `eslint-config-ns-ts`
  * [8d921a8](https://github.com/natterstefan/eslint-config-ns/commit/8d921a863cbe3bc0cd60e7e04b12c2860c29d903)
    feat: added react/jsx-props-no-spreading setting
    ([@natterstefan](https://github.com/natterstefan))

## v1.5.0 (2021-04-03)

#### :rocket: New Feature

* `eslint-config-ns`, `eslint-config-ns-ts`
  * [#30](https://github.com/natterstefan/eslint-config-ns/pull/30) feat:
    updated eslint (js and ts) config based on latest used settings
    ([@natterstefan](https://github.com/natterstefan))
  * [#29](https://github.com/natterstefan/eslint-config-ns/pull/29) feat: added
    eslint-config-ns-ts (merge)
    ([@natterstefan](https://github.com/natterstefan))

## v1.5.0-alpha.0 (2021-03-07)

#### :rocket: New Feature

* `eslint-config-ns`, `example-app`
  * [#28](https://github.com/natterstefan/eslint-config-ns/pull/28) feat: lerna
    setup ([@natterstefan](https://github.com/natterstefan))
* Other
  * [#27](https://github.com/natterstefan/eslint-config-ns/pull/27) feat:
    updated several devDependencies
    ([@natterstefan](https://github.com/natterstefan))

## [1.4.1](https://github.com/natterstefan/eslint-config-ns/compare/v1.4.0...v1.4.1) (2020-10-27)

### Fixes

* removed prettier.js file
  ([24c766d](https://github.com/natterstefan/eslint-config-ns/commit/24c766d4cbf50a3107b487049a627283125495b2))

## [1.4.0](https://github.com/natterstefan/eslint-config-ns/compare/v1.3.0...v1.4.0) (2020-10-27)

### Features

* added **DEV** globals, disabled several rules, added settings
  ([a22efc2](https://github.com/natterstefan/eslint-config-ns/commit/a22efc2bfd6a5bfce362848552be24c2060ef472))

## [1.3.0](https://github.com/natterstefan/eslint-config-ns/compare/v1.2.0...v1.3.0) (2020-10-09)

### Features

* added yml overwrite rule for prettier; deactivate import/extensions
  ([847d205](https://github.com/natterstefan/eslint-config-ns/commit/847d205bbaa0d82dbaa39e8bf9fcf0bf062e4db9))
* updated peer- and devDependencies
  ([8aa7797](https://github.com/natterstefan/eslint-config-ns/commit/8aa779741f0be034edec40be694802068c054dd8))

## [1.2.0](https://github.com/natterstefan/eslint-config-ns/compare/v1.1.0...v1.2.0) (2020-05-24)

### Features

* applied recommended presets & changed rules
  ([8a91880](https://github.com/natterstefan/eslint-config-ns/commit/8a91880c395c89a631dde7fb9b249197f6f75190))
* ESLint (base, babel, configs and plugins) and Prettier updated
  ([3a07e5d](https://github.com/natterstefan/eslint-config-ns/commit/3a07e5df9676f619d873e001ba384e85f75aa168))

## [1.1.0](https://github.com/natterstefan/eslint-config-ns/compare/v1.0.0...v1.1.0) (2020-01-01)

### Features

* optimise prettier config and plugin (settings and usage)
  ([e93032a](https://github.com/natterstefan/eslint-config-ns/commit/e93032aa6aeb06f0c83c1cf27ab1bbe6e8c18d32))
* updated peerDependencies to latest version; and example app dependencies
  ([c80cc1c](https://github.com/natterstefan/eslint-config-ns/commit/c80cc1c14f164d61eaec644f8534d9c9a32bb354))

## 2019/10/16 [1.0.0][10]

### Changed

* **Breaking**: updated ESLint from `5.x` to `>=6.5.x`, `eslint-config-airbnb`
  from `17.x` to `>=18.0.1`, `eslint-config-prettier` from `5.x` to `>=6.4.0`
  and `eslint-plugin-react-hooks` from `1.6.x` to `>=2.1.2`
* updated all ESLint dependencies (eg. plugins and configs) to latest (major)
  version
* updated existing ESLint rules
  * Note: some rules changed, for instance: `<>` is preferred over
    `React.Fragment`
* updated example app's dependencies
* Development: upgraded node version from `v10.14` to `v12.12`

## 2019/07/21 [0.5.0][9]

### Changed

* feat: update peerDependencies' versions to latest supported version, but
  without breaking ESLint change from 5.x to 6.x

## 2019/04/05 [0.4.0][8]

### Added

* [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)

### Changed

* upgraded all dependencies to latest version (updated example as well)
* changeed all `dependencies` to `peerDependencies`

## 2019/02/03 [0.3.0][7]

### Added

* [`import/order`](https://github.com/benmosher/eslint-plugin-import/blob/master/docs/rules/order.md)
  (works with
  [`import/first`](https://github.com/benmosher/eslint-plugin-import/blob/master/docs/rules/first.md))
* [`sort-keys`](https://eslint.org/docs/rules/sort-keys)

### Changed

* changed prettier's `printWidth` from 100 back to 80
* upgraded all dependencies to latest version (updated example as well)
* upgraded node version (via `.nvmrc`) from 8 to 10

### Deprecated

* deprecated [`sort-imports`](https://eslint.org/docs/rules/sort-imports),
  because it does not work properly with
  [`import/order`](https://github.com/benmosher/eslint-plugin-import/blob/master/docs/rules/order.md),
  see the
  [#389 issue](https://github.com/benmosher/eslint-plugin-import/issues/389).

### Removed

* `globals` from the ESLint configuration, as they are defined in the `env`
  already

## 2018/08/25 [0.2.0][6]

### Removed

* removed stylelint and moved into own package:
  <https://github.com/natterstefan/stylelint-config-ns>

## 2018/08/25 [0.1.3][5]

### Fix

* fixed missing files in published npm module

## 2018/08/25 [0.1.2][4]

### Changed

* Remove scope from package name

## 2018/08/25 [0.1.1][3]

### Changed

* Prepare package for npm release

## 2018/05/27 [0.1.0][2]

### Added

* Initial setup with prettier, esLint and stylelint

[2]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.1.0
[3]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.1.1
[4]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.1.2
[5]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.1.3
[6]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.2.0
[7]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.3.0
[8]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.4.0
[9]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v0.5.0
[10]: https://github.com/natterstefan/eslint-config-ns/releases/tag/v1.0.0
