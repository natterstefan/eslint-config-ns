import path from 'node:path'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { ESLint } from 'eslint'

import { getPresets } from '../src/index.js'

import { fixturesDir, ruleIds } from './helpers/lint.js'

const graphqlDir = path.join(fixturesDir, 'graphql')

/**
 * Lints `code` as the GraphQL document `fileName` against the fixture schema,
 * with the given presets next to `graphql`.
 *
 * @param {string} code
 * @param {Array<Parameters<typeof getPresets>[number]>} [presets]
 * @param {string} [fileName]
 */
async function lintGraphQL(code, presets = [], fileName = 'trip.graphql') {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [
      ...(await getPresets(...presets, 'graphql')),
      {
        // what a project's graphql-config file provides
        files: ['**/*.graphql'],
        languageOptions: {
          parserOptions: {
            graphQLConfig: {
              schema: path.join(graphqlDir, 'schema.graphql'),
              documents: [path.join(graphqlDir, 'documents', '*.graphql')],
            },
          },
        },
      },
    ],
    cwd: graphqlDir,
  })
  const [result] = await eslint.lintText(code, {
    filePath: path.join(graphqlDir, 'documents', fileName),
  })
  return result.messages
}

describe('graphql preset', () => {
  it('accepts a valid operation', async () => {
    const messages = await lintGraphQL(
      'query Trip($id: ID!) { trip(id: $id) { id title } }\n',
    )
    assert.deepEqual(messages, [])
  })

  it('reports a field the schema does not have', async () => {
    const messages = await lintGraphQL(
      'query Trip($id: ID!) { trip(id: $id) { id name } }\n',
    )
    assert.ok(
      ruleIds(messages).includes('@graphql-eslint/fields-on-correct-type'),
    )
  })

  it('reports an anonymous operation', async () => {
    const messages = await lintGraphQL('{ trips { id title } }\n')
    assert.ok(
      ruleIds(messages).includes('@graphql-eslint/no-anonymous-operations'),
    )
  })

  it('requires `id` in a selection that has one', async () => {
    const messages = await lintGraphQL('query Trips { trips { title } }\n')
    assert.ok(ruleIds(messages).includes('@graphql-eslint/require-selections'))
  })

  it('warns on a deprecated field', async () => {
    const messages = await lintGraphQL('query Trips { trips { id code } }\n')
    const deprecated = messages.find(
      message => message.ruleId === '@graphql-eslint/no-deprecated',
    )
    assert.equal(deprecated?.severity, 1)
  })

  it('leaves operation names to the project', async () => {
    const messages = await lintGraphQL(
      'query getTripsQuery { trips { id title } }\n',
    )
    assert.deepEqual(messages, [])
  })

  it('runs next to the other presets without errors', async () => {
    const messages = await lintGraphQL(
      'query Trip($id: ID!) { trip(id: $id) { id title } }\n',
      ['typescript', 'react', 'jest', 'prettier'],
    )
    assert.deepEqual(messages, [])
  })
})
