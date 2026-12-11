// @ts-check

/** @type {Array<import('eslint').Linter.Config>} */
let coreWebVitals
/** @type {Array<import('eslint').Linter.Config>} */
let typescript

try {
  coreWebVitals = (await import('eslint-config-next/core-web-vitals')).default
  typescript = (await import('eslint-config-next/typescript')).default
} catch {
  throw new Error(
    'eslint-config-ns: The "next" preset requires "eslint-config-next". Install it: npm install --save-dev eslint-config-next',
  )
}

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [...coreWebVitals, ...typescript]

export default config
