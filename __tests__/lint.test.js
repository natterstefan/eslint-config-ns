import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'

import { createESLint, fixturesDir, lint, ruleIds } from './helpers/lint.js'

describe('javascript preset', () => {
  it('reports import order without blank line between groups', async () => {
    const messages = await lint(
      ['javascript'],
      "import b from './b.js'\nimport fs from 'node:fs'\n",
      'src/a.js',
    )
    assert.ok(ruleIds(messages).includes('import-x/order'), ruleIds(messages))
  })

  it('allows ++', async () => {
    const messages = await lint(
      ['javascript'],
      'let i = 0\ni++\nexport default i\n',
      'src/a.js',
    )
    assert.ok(!ruleIds(messages).includes('no-plusplus'))
  })

  it('reports var (Airbnb)', async () => {
    const messages = await lint(
      ['javascript'],
      'var x = 1\nexport default x\n',
      'src/a.js',
    )
    assert.ok(ruleIds(messages).includes('no-var'), ruleIds(messages))
  })

  it('turns formatting rules off with prettier', async () => {
    const eslint = await createESLint(['javascript', 'prettier'])
    const config = await eslint.calculateConfigForFile(
      path.join(fixturesDir, 'a.js'),
    )
    for (const rule of [
      'indent',
      'quotes',
      'semi',
      'comma-dangle',
      'max-len',
      'arrow-parens',
    ]) {
      const entry = config.rules?.[rule]
      const severity = Array.isArray(entry) ? entry[0] : entry
      assert.ok(
        severity === undefined || severity === 0 || severity === 'off',
        `${rule} is ${JSON.stringify(entry)}`,
      )
    }
  })
})
