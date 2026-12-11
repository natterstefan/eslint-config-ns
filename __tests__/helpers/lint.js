// @ts-check

import path from 'node:path'

import { ESLint } from 'eslint'

import { getPresets } from '../../src/index.js'

/**
 * Directory used as ESLint's `cwd`; `lintText` needs no real files there. It
 * sits outside `__tests__` so that the `__tests__` globs of the presets do not match
 * every linted file.
 */
export const fixturesDir = path.join(
  import.meta.dirname,
  '..',
  '..',
  'fixtures',
)

/**
 * Creates an ESLint instance that uses only the given presets.
 *
 * @param {Parameters<typeof getPresets>} presets
 * @returns {Promise<ESLint>}
 */
export async function createESLint(presets) {
  return new ESLint({
    overrideConfigFile: true,
    overrideConfig: await getPresets(...presets),
    cwd: fixturesDir,
  })
}

/**
 * Lints `code` as if it were the file `filePath` with the given presets.
 *
 * @param {Parameters<typeof getPresets>} presets
 * @param {string} code
 * @param {string} filePath - path relative to the fixtures directory
 * @returns {Promise<import('eslint').Linter.LintMessage[]>}
 */
export async function lint(presets, code, filePath) {
  const eslint = await createESLint(presets)
  const [result] = await eslint.lintText(code, {
    filePath: path.join(fixturesDir, filePath),
  })
  return result.messages
}

/**
 * Returns the rule IDs of the messages (fatal parsing errors have none).
 *
 * @param {import('eslint').Linter.LintMessage[]} messages
 * @returns {string[]}
 */
export function ruleIds(messages) {
  return messages.flatMap(message => (message.ruleId ? [message.ruleId] : []))
}
