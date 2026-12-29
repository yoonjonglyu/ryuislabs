import type { Locale } from '@/constants/i18n'
import { vaultCopy } from '@/constants/translations/vault'
import Demo from './Demo'
import styles from './vault.module.css'

export default function VaultGuide({ locale }: { locale: Locale }) {
  const copy = vaultCopy[locale]
  return <>
    <Demo labels={copy.demo} />
    <section id="vault-trust" className={styles.trust}>
      <h2>{copy.trust}</h2>
      <p>{copy.review}</p>
      {copy.topics.map(([title, body], i) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{body}</p>
          {i === 0 && <code>Argon2id · 64 MiB · t=4 · p=3 · AES-256-GCM</code>}
          {i === 1 && <code>
            v1 / version, appName, exportedAt, totalItems, vaultData[]<br/>
            vaultData[] / id, version, app, createdAt, meta?, kdf, cipher, wrappedDeks[], payload<br/>
            kdf / name, salt, iterations, hash, memoryKb?, parallelism?<br/>
            cipher / AES-GCM, iv, tagLength=128, keyLength=256<br/>
            wrappedDeks[] / type, alg, iv, payload, kdf?<br/>
            Base64 / salt, iv, payload
          </code>}
        </details>
      ))}
    </section>
  </>
}
