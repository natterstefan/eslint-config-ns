// @ts-check

/**
 * Loads the relevant ESLint configuration files.
 *
 * This enables to avoid loading plugins that may have
 * peer dependencies that are not installed.
 *
 * inspired by https://github.com/molindo/eslint-config-molindo/blob/9c0d2ce5993487600a7401de3c0dff61b08c46f6/src/index.js#L3-L17
 *
 * @param {...('graphql'|'javascript'|'jest'|'next'|'prettier'|'react'|'react-compiler'|'storybook'|'stylistic'|'typescript')} names - The names of configurations to load
 * The `next` preset is applied after the other presets, so that its
 * exceptions for Next.js files win, and the `prettier` preset is always
 * applied last, so that it turns off the formatting rules of every other
 * preset, whatever order the names have.
 *
 * @returns {Promise<import('eslint').Linter.Config[]>}
 */
export async function getPresets(...names) {
  const ordered = [
    ...names.filter(name => name !== 'next' && name !== 'prettier'),
    ...names.filter(name => name === 'next'),
    ...names.filter(name => name === 'prettier'),
  ]
  const config = await Promise.all(
    ordered.map(name => import(`./${name}.js`).then(mod => mod.default)),
  )
  return config.flat()
}
