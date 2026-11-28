import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { PLUGIN_VERSION, PRICE_VERSION } from '../index.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const manifest = JSON.parse(read('package.json'))
const market = JSON.parse(read('market/index.json'))
const changelog = read('CHANGELOG.md')
const readme = read('README.md')

test('runtime version is the package.json version', () => {
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
  assert.equal(PLUGIN_VERSION, manifest.version)
})

test('market index advertises the package version and keeps its history', () => {
  const plugin = market.plugins.find((entry) => entry.name === manifest.name)
  assert.ok(plugin, 'market index lists this package')
  assert.ok(Array.isArray(plugin.versions) && plugin.versions.length > 0)

  const latest = plugin.versions[0]
  assert.equal(latest.version, manifest.version)
  assert.equal(latest.source.type, 'npm')
  assert.equal(latest.engines.dsh, manifest.engines.dsh)
  assert.ok(Number.isFinite(latest.publishTimestamp))

  const versions = plugin.versions.map((entry) => entry.version)
  for (const historical of ['1.6.0', '1.6.1']) {
    assert.ok(versions.includes(historical), `market history keeps ${historical}`)
  }
})

test('changelog and install docs name the package version', () => {
  const released = [...changelog.matchAll(/^##\s+(\d+\.\d+\.\d+)\b/gm)].map((match) => match[1])
  assert.ok(released.length > 0)
  assert.equal(released[0], manifest.version)
  for (const historical of ['1.6.0', '1.6.1']) {
    assert.ok(released.includes(historical), `changelog keeps ${historical}`)
  }

  // Exactly one tarball example, for the current package version.
  const tarballs = [...readme.matchAll(/dsh-subscription-balance-(\d+\.\d+\.\d+)\.tgz/g)]
    .map((match) => match[1])
  assert.deepEqual([...new Set(tarballs)], [manifest.version])
  assert.ok(readme.includes(`git tag v${manifest.version}`))
  assert.ok(readme.includes(`dsh-subscription-balance@${manifest.version}`))
})

test('the price table version is independent of the plugin version', () => {
  assert.match(PRICE_VERSION, /^\d{4}-\d{2}-\d{2}$/)
  assert.notEqual(PRICE_VERSION, manifest.version)
})
