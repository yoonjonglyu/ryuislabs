// node --experimental-strip-types --test tests/seedvault.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { sealSample, recoverSample, sample, demoPassword } from '../components/seedvault/sample.ts'
import { vaultCopy } from '../constants/translations/vault.ts'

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
