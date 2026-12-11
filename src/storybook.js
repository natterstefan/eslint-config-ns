// @ts-check

import { configs as storybookConfigs } from 'eslint-plugin-storybook'

/**
 * @see https://github.com/storybookjs/eslint-plugin-storybook
 * @type {Array<import('eslint').Linter.Config>}
 */
// @ts-expect-error -- the plugin's rule types do not match ESLint's Plugin type
const recommended = storybookConfigs['flat/recommended']

/**
 * @type {Array<import('eslint').Linter.Config>}
 */
const config = [...recommended]

export default config
