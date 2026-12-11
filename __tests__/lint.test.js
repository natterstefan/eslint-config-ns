import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { lint, ruleIds } from './helpers/lint.js'

describe('javascript preset', () => {
  it('reports import order without blank line between groups', async () => {
    const messages = await lint(
      ['javascript'],
      "import b from './b.js'\nimport fs from 'node:fs'\n",
      'src/a.js',
    )
    assert.ok(ruleIds(messages).includes('import/order'), ruleIds(messages))
  })

  it('allows ++', async () => {
    const messages = await lint(
      ['javascript'],
      'let i = 0\ni++\nexport default i\n',
      'src/a.js',
    )
    assert.ok(!ruleIds(messages).includes('no-plusplus'))
  })
})
