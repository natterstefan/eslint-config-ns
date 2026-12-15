import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'

import { getPresets } from '../src/index.js'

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

  it('allows for…of and continue, still reports for…in', async () => {
    const ids = ruleIds(
      await lint(
        ['javascript'],
        'const xs = [1, 2]\nlet sum = 0\nfor (const x of xs) {\n  if (x > 1) continue\n  sum += x\n}\nfor (const key in { a: 1 }) {\n  sum += key.length\n}\nexport default sum\n',
        'src/a.js',
      ),
    )
    assert.ok(!ids.includes('no-continue'), ids)
    assert.equal(ids.filter(id => id === 'no-restricted-syntax').length, 1, ids)
  })

  it('allows calling a function declared below, still reports variables', async () => {
    for (const [presets, file, rule] of [
      [['javascript'], 'src/a.js', 'no-use-before-define'],
      [['typescript'], 'src/a.ts', '@typescript-eslint/no-use-before-define'],
    ]) {
      const ids = ruleIds(
        await lint(
          /** @type {any} */ (presets),
          'export const a = b()\nexport const c = d\nfunction b() {\n  return 1\n}\nconst d = 2\n',
          /** @type {string} */ (file),
        ),
      )
      assert.equal(ids.filter(id => id === rule).length, 1, ids)
    }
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

  it('resolves extensionless imports of .jsx files', async () => {
    for (const file of ['resolve/app.js', 'resolve/app.jsx']) {
      const messages = await lint(
        ['javascript', 'react', 'prettier'],
        "import Button from './Button'\n\nexport default Button\n",
        file,
      )
      assert.ok(
        !ruleIds(messages).includes('import-x/no-unresolved'),
        ruleIds(messages),
      )
    }
  })

  it('still reports imports that do not resolve', async () => {
    const messages = await lint(
      ['javascript'],
      "import Missing from './Missing'\n\nexport default Missing\n",
      'resolve/app.js',
    )
    assert.ok(
      ruleIds(messages).includes('import-x/no-unresolved'),
      ruleIds(messages),
    )
  })
})

describe('react preset', () => {
  it('reports a missing key', async () => {
    const messages = await lint(
      ['react'],
      'export const L = ({ xs }) => <ul>{xs.map(x => <li>{x}</li>)}</ul>\n',
      'src/c.jsx',
    )
    assert.ok(
      ruleIds(messages).includes('@eslint-react/no-missing-key'),
      ruleIds(messages),
    )
  })

  it('reports conditional hooks', async () => {
    const messages = await lint(
      ['react'],
      "import { useState } from 'react'\nexport function C({ a }) { if (a) { useState(0) } return null }\n",
      'src/c.jsx',
    )
    assert.ok(
      ruleIds(messages).includes('react-hooks/rules-of-hooks'),
      ruleIds(messages),
    )
  })

  it('reports images without alt text', async () => {
    const messages = await lint(
      ['react'],
      'export const I = () => <img src="x.png" />\n',
      'src/c.jsx',
    )
    assert.ok(
      ruleIds(messages).includes('jsx-a11y-x/alt-text'),
      ruleIds(messages),
    )
  })
})

describe('jest preset', () => {
  const code = "it.only('x', () => { expect(1).toEqual(1) })\n"

  it('applies the custom rules to test files', async () => {
    const ids = ruleIds(await lint(['jest'], code, 'src/a.test.js'))
    assert.ok(ids.includes('jest/no-focused-tests'), ids)
    assert.ok(ids.includes('jest/prefer-strict-equal'), ids)
  })

  it('does not apply to other files', async () => {
    const ids = ruleIds(await lint(['jest'], code, 'src/a.js'))
    assert.ok(!ids.some(id => id.startsWith('jest/')), ids)
  })
})

describe('typescript preset', () => {
  it('lints without a tsconfig.json and reports interface names', async () => {
    const messages = await lint(
      ['typescript'],
      'export interface Props { a: string }\n',
      'src/a.ts',
    )
    assert.ok(!messages.some(message => message.fatal), messages)
    assert.ok(
      ruleIds(messages).includes('@typescript-eslint/naming-convention'),
      ruleIds(messages),
    )
  })

  it('accepts augmented global interfaces such as Window', async () => {
    const messages = await lint(
      ['typescript'],
      'declare global {\n  interface Window {\n    hbspt?: unknown\n  }\n}\n\nexport {}\n',
      'src/global.d.ts',
    )
    assert.ok(
      !ruleIds(messages).includes('@typescript-eslint/naming-convention'),
      ruleIds(messages),
    )
  })

  it('accepts interfaces prefixed with I', async () => {
    const messages = await lint(
      ['typescript'],
      'export interface IProps { a: string }\n',
      'src/b.ts',
    )
    assert.deepEqual(messages, [])
  })

  it('allows short-circuit expressions like the javascript preset', async () => {
    const messages = await lint(
      ['typescript'],
      'declare const ready: boolean\ndeclare function start(): void\n\nready && start()\n',
      'src/b.ts',
    )
    assert.ok(
      !ruleIds(messages).includes('@typescript-eslint/no-unused-expressions'),
      ruleIds(messages),
    )
  })

  it('still reports unused expressions in TypeScript files', async () => {
    const messages = await lint(
      ['typescript'],
      'declare const a: number\n\na + 1\n',
      'src/b.ts',
    )
    assert.ok(
      ruleIds(messages).includes('@typescript-eslint/no-unused-expressions'),
      ruleIds(messages),
    )
  })
})

describe('next preset', () => {
  it('combines with typescript and react presets', async () => {
    const messages = await lint(
      ['typescript', 'react', 'next'],
      'export default function Page() { return <img src="/a.png" alt="" /> }\n',
      'app/page.tsx',
    )
    assert.ok(
      ruleIds(messages).includes('@next/next/no-img-element'),
      ruleIds(messages),
    )
  })
})

describe('next preset with Next.js files', () => {
  it('allows re-exporting a default in route files, in any preset order', async () => {
    for (const presets of [
      ['typescript', 'react', 'next'],
      ['next', 'typescript', 'react'],
    ]) {
      const ids = ruleIds(
        await lint(
          /** @type {any} */ (presets),
          "export { default } from './opengraph-image'\n",
          'src/app/[locale]/page-a/twitter-image.tsx',
        ),
      )
      assert.ok(!ids.includes('no-restricted-exports'), ids)
    }
  })

  it('still reports a re-exported default outside route files', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript', 'react', 'next'],
        "export { default } from './button'\n",
        'src/components/index.ts',
      ),
    )
    assert.ok(ids.includes('no-restricted-exports'), ids)
  })

  it('parses .mts files with the TypeScript parser', async () => {
    const messages = await lint(
      ['typescript', 'react', 'next'],
      'export interface IConfig {\n  a: string\n}\n',
      'vitest.config.mts',
    )
    assert.deepEqual(
      messages.filter(message => message.fatal),
      [],
    )
  })

  it('accepts next/font imports', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript', 'react', 'next'],
        "import { DM_Sans } from 'next/font/google'\n\nexport const font = DM_Sans({ subsets: ['latin'] })\n",
        'src/app/fonts.ts',
      ),
    )
    assert.ok(!ids.includes('camelcase'), ids)
  })

  it('gives eslint-plugin-react a React version instead of "detect"', async () => {
    const eslint = await createESLint(['typescript', 'react', 'next'])
    const config = await eslint.calculateConfigForFile(
      path.join(fixturesDir, 'app/page.tsx'),
    )
    const version = config.settings?.react?.version
    assert.match(String(version), /^\d+\.\d+\.\d+/)
  })

  it('registers one @typescript-eslint and react-hooks plugin object each', async () => {
    const configs = await getPresets('typescript', 'react', 'next')
    for (const name of ['@typescript-eslint', 'react-hooks']) {
      const plugins = new Set(
        configs.flatMap(entry =>
          entry.plugins?.[name] ? [entry.plugins[name]] : [],
        ),
      )
      assert.equal(plugins.size, 1, name)
    }
  })
})

describe('dev dependencies', () => {
  const extraneous = 'import-x/no-extraneous-dependencies'

  it('are allowed in TypeScript test files', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript'],
        "import { ESLint } from 'eslint'\n\nexport default ESLint\n",
        'src/component.test.tsx',
      ),
    )
    assert.ok(!ids.includes(extraneous), ids)
  })

  it('are allowed in the flat config file', async () => {
    const ids = ruleIds(
      await lint(
        ['javascript'],
        "import { ESLint } from 'eslint'\n\nexport default ESLint\n",
        'eslint.config.mjs',
      ),
    )
    assert.ok(!ids.includes(extraneous), ids)
  })

  it('are still reported in source files', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript'],
        "import { ESLint } from 'eslint'\n\nexport default ESLint\n",
        'src/component.tsx',
      ),
    )
    assert.ok(ids.includes(extraneous), ids)
  })
})

describe('typescript class rules', () => {
  it('allow constructors with parameter properties', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript'],
        'export class User {\n  constructor(public name: string) {}\n}\n',
        'src/user.ts',
      ),
    )
    assert.ok(!ids.includes('no-useless-constructor'), ids)
    assert.ok(!ids.includes('no-empty-function'), ids)
    assert.ok(!ids.includes('@typescript-eslint/no-useless-constructor'), ids)
  })

  it('still report useless constructors', async () => {
    const ids = ruleIds(
      await lint(
        ['typescript'],
        'export class User {\n  constructor() {}\n}\n',
        'src/user.ts',
      ),
    )
    assert.ok(ids.includes('@typescript-eslint/no-useless-constructor'), ids)
  })
})

describe('getPresets', () => {
  it('applies the prettier preset last', async () => {
    const eslint = await createESLint(['prettier', 'javascript'])
    const config = await eslint.calculateConfigForFile(
      path.join(fixturesDir, 'a.js'),
    )
    const entry = config.rules?.['no-unexpected-multiline']
    const severity = Array.isArray(entry) ? entry[0] : entry
    assert.ok(severity === 0 || severity === 'off', JSON.stringify(entry))
  })
})

describe('stylistic preset', () => {
  it('reports formatting problems', async () => {
    const ids = ruleIds(
      await lint(
        ['javascript', 'stylistic'],
        'const f = a => a ? 1 : 2\nexport default f\n',
        'src/a.js',
      ),
    )
    assert.ok(ids.includes('@stylistic/semi'), ids)
    assert.ok(ids.includes('@stylistic/no-confusing-arrow'), ids)
  })

  it('is turned off by the prettier preset', async () => {
    const ids = ruleIds(
      await lint(
        ['javascript', 'stylistic', 'prettier'],
        'const f = a => a ? 1 : 2\nexport default f\n',
        'src/a.js',
      ),
    )
    assert.ok(!ids.some(id => id.startsWith('@stylistic/')), ids)
  })
})
