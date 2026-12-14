// @ts-check

import { createRequire } from 'node:module'
import path from 'node:path'

import reactHooks from 'eslint-plugin-react-hooks'
import { parser as tsParser, plugin as tsPlugin } from 'typescript-eslint'

import { ERROR, typescriptFiles } from './config.js'

/** @type {Array<import('eslint').Linter.Config>} */
let coreWebVitals

try {
  coreWebVitals = (await import('eslint-config-next/core-web-vitals')).default
} catch {
  throw new Error(
    'eslint-config-ns: The "next" preset requires "eslint-config-next". Install it: npm install --save-dev eslint-config-next',
  )
}

/**
 * eslint-config-next registers `@typescript-eslint` and `react-hooks` with its
 * own copies of the plugins. When the project resolves a different version
 * than this package does, ESLint refuses the second plugin object under the
 * same name ("Cannot redefine plugin"). Registering this package's copies
 * keeps one object per name, whatever the lockfile holds.
 *
 * @type {Record<string, import('eslint').ESLint.Plugin>}
 */
const sharedPlugins = {
  '@typescript-eslint': /** @type {import('eslint').ESLint.Plugin} */ (
    tsPlugin
  ),
  'react-hooks': reactHooks,
}

/**
 * @param {import('eslint').Linter.Config} entry
 * @returns {import('eslint').Linter.Config}
 */
function withSharedPlugins(entry) {
  if (!entry.plugins) return entry
  const plugins = Object.fromEntries(
    Object.entries(entry.plugins).map(([name, plugin]) => [
      name,
      sharedPlugins[name] ?? plugin,
    ]),
  )
  const usesTypescriptParser =
    entry.plugins['@typescript-eslint'] !== undefined &&
    entry.languageOptions?.parser !== undefined
  return {
    ...entry,
    plugins,
    ...(usesTypescriptParser && {
      languageOptions: { ...entry.languageOptions, parser: tsParser },
    }),
  }
}

/**
 * eslint-config-next sets `settings.react.version` to "detect".
 * eslint-plugin-react 7 detects it through `context.getFilename()`, which
 * ESLint 10 removed, so linting crashes. Resolving the installed React here
 * gives the plugin a version and skips its detection.
 *
 * @returns {string | undefined}
 */
function installedReactVersion() {
  const bases = [path.join(process.cwd(), 'package.json'), import.meta.filename]
  const resolve = (/** @type {string} */ base) => {
    try {
      return createRequire(base)('react/package.json').version
    } catch {
      return undefined
    }
  }
  return bases.map(resolve).find(Boolean)
}

const reactVersion = installedReactVersion()

/**
 * Next.js reads these files by name and their default export, so re-exporting
 * a default (`export { default } from './opengraph-image'`) is the intended
 * pattern there.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions
 */
const routeFiles = [
  '**/{page,layout,template,default,loading,error,global-error,not-found,forbidden,unauthorized,route}.{js,jsx,ts,tsx}',
  '**/{opengraph-image,twitter-image,icon,apple-icon,sitemap,robots,manifest}.{js,jsx,ts,tsx}',
  '**/{middleware,proxy,instrumentation,instrumentation-client}.{js,ts}',
  '**/pages/**/*.{js,jsx,ts,tsx}',
]

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [
  ...coreWebVitals.map(withSharedPlugins),
  {
    // eslint-config-next parses with its own Babel parser, which before
    // eslint-config-next 16.4 lacks ESLint 10's `scopeManager.addGlobals`, and
    // which also handles `.mts` and `.cts`, where TypeScript rules need type
    // information from the TypeScript parser
    name: 'eslint-config-ns/next/parser',
    files: ['**/*.{js,jsx,mjs,cjs}', ...typescriptFiles],
    languageOptions: { parser: tsParser },
  },

  ...(reactVersion
    ? [
        {
          name: 'eslint-config-ns/next/react-version',
          settings: { react: { version: reactVersion } },
        },
      ]
    : []),
  {
    name: 'eslint-config-ns/next',
    rules: {
      // `next/font` exports fonts by their family name (`DM_Sans`)
      camelcase: [
        ERROR,
        {
          properties: 'never',
          ignoreDestructuring: false,
          ignoreImports: true,
        },
      ],
    },
  },
  {
    name: 'eslint-config-ns/next/route-files',
    files: routeFiles,
    rules: {
      'no-restricted-exports': [ERROR, { restrictedNamedExports: ['then'] }],
    },
  },
]

export default config
