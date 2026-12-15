// @ts-check

import { ERROR, OFF, WARN } from './config.js'

/** @type {typeof import('@graphql-eslint/eslint-plugin')} */
let graphqlPlugin

try {
  graphqlPlugin = await import('@graphql-eslint/eslint-plugin')
} catch {
  throw new Error(
    'eslint-config-ns: The "graphql" preset requires "@graphql-eslint/eslint-plugin" and "graphql". Install them: npm install --save-dev @graphql-eslint/eslint-plugin graphql',
  )
}

/**
 * Lints GraphQL documents (`.graphql` and `.gql` files) against the schema.
 *
 * The preset sets no schema: `@graphql-eslint` reads it from the project's
 * graphql-config file (`graphql.config.ts`, `.graphqlrc.yml`, ...), the same
 * file the GraphQL editor extensions and codegen read. A project with several
 * schemas lists them as `projects` there.
 *
 * @see https://the-guild.dev/graphql/eslint/docs
 * @see https://the-guild.dev/graphql/config/docs
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  {
    name: 'eslint-config-ns/graphql',
    files: ['**/*.{graphql,gql}'],
    languageOptions: {
      parser: graphqlPlugin.parser,
    },
    plugins: {
      '@graphql-eslint': /** @type {import('eslint').ESLint.Plugin} */ (
        /** @type {unknown} */ (graphqlPlugin)
      ),
    },
    rules: {
      // the GraphQL validation rules (graphql-js) plus a few more checks on
      // operations and fragments
      ...graphqlPlugin.configs['flat/operations-recommended'].rules,
      // naming styles and query depth are project decisions, not errors
      '@graphql-eslint/naming-convention': OFF,
      '@graphql-eslint/selection-set-depth': OFF,
      // a deprecated field still works; it should not block a build
      '@graphql-eslint/no-deprecated': WARN,
      // Apollo and other normalising caches key their entries by `id`; a
      // selection without it leaves stale or duplicated entries in the cache
      '@graphql-eslint/require-selections': [ERROR, { fieldName: 'id' }],
    },
  },
]

export default config
