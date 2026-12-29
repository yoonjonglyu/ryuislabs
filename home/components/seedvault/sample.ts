// Public fixtures only. Match crypto-core encryptSeed's direct v1 web envelope.
export const sample = 'Museum locker · B-17'
export const demoPassword = 'SeedVault-DEMO-only'
const utf8 = new TextEncoder()
const encode = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes))
const decode = (value: string) => Uint8Array.from(atob(value), c => c.charCodeAt(0))

async function derive(salt: Uint8Array<ArrayBuffer>) {
  const base = await crypto.subtle.importKey('raw', utf8.encode(demoPassword), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 310000 },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  )
}

export async function sealSample() {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await derive(salt), utf8.encode(sample))
  return JSON.stringify({
    id: crypto.randomUUID(), version: 1, app: { name: 'seedvault', platform: 'web' },
    kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: 310000, salt: encode(salt) },
    cipher: { name: 'AES-GCM', iv: encode(iv), tagLength: 128, keyLength: 256 },
    wrappedDeks: [], payload: encode(new Uint8Array(data)), createdAt: Date.now(),
    meta: { label: 'DEMO ONLY' }
  })
}

export async function recoverSample(copy: string) {
  const { cipher, kdf, payload } = JSON.parse(copy)
  const bytes = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: decode(cipher.iv) }, await derive(decode(kdf.salt)), decode(payload)
  )
  const result = new TextDecoder().decode(bytes)
  if (result !== sample) throw Error('Unexpected demo result')
  return result
}
