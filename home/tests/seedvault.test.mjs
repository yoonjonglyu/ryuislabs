// node --experimental-strip-types --test tests/seedvault.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { sealSample, recoverSample, sample, demoPassword } from '../components/seedvault/sample.ts'
import { vaultCopy, vaultScreenshotCopy } from '../constants/translations/vault.ts'

test('public fixture round trips through a serialized direct v1 copy', async () => {
  const copy = await sealSample()
  const envelope = JSON.parse(copy)
  assert.equal(envelope.version, 1)
  assert.deepEqual(envelope.wrappedDeks, [])
  assert.ok(!copy.includes(sample) && !copy.includes(demoPassword))
  assert.equal(await recoverSample(copy), sample)
  const next = JSON.parse(await sealSample())
  assert.notEqual(next.kdf.salt, envelope.kdf.salt)
  assert.notEqual(next.cipher.iv, envelope.cipher.iv)
  envelope.payload = next.payload
  await assert.rejects(recoverSample(JSON.stringify(envelope)))
})

test('each landing locale covers every action and trust topic', () => {
  assert.deepEqual(Object.keys(vaultCopy).sort(), ['en', 'ja', 'ko', 'zh-TW'])
  for (const copy of Object.values(vaultCopy)) {
    assert.equal(copy.demo.length, 12)
    assert.ok(copy.demo.every(Boolean))
    assert.equal(copy.topics.length, 4)
    assert.ok(copy.review)
  }
})


test('localized screenshot set exists, is portrait PNG and has descriptive alt text', () => {
  const names = ['01-vault', '02-secrets', '03-encrypted', '04-qr', '05-recovery']
  for (const locale of Object.keys(vaultCopy)) {
    assert.equal(vaultScreenshotCopy[locale].alt.length, names.length)
    assert.ok(vaultScreenshotCopy[locale].note)
    for (const name of names) {
      const path = fileURLToPath(new URL('../public/images/products/seedvault/store-v2/' + locale + '/' + name + '.png', import.meta.url))
      assert.ok(existsSync(path), path)
      const png = readFileSync(path)
      assert.equal(png.readUInt32BE(16), 1080)
      assert.equal(png.readUInt32BE(20), 1920)
    }
  }
})
