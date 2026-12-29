'use client'

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { demoPassword, recoverSample, sample, sealSample } from './sample'
import styles from './vault.module.css'

export default function Demo({ labels }: { labels: readonly string[] }) {
  const [title, note, encrypt, exportLabel, clear, restore, again, empty, success, error, save, retained] = labels
  const [item, setItem] = useState(sample)
  const [copy, setCopy] = useState('')
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function advance() {
    setBusy(true)
    setFailed(false)
    try {
      switch (step) {
        case 0: setItem(await sealSample()); break
        case 1: setCopy(item); break
        case 2: setItem(''); break
        case 3: setItem(await recoverSample(copy)); break
        case 4: setCopy(''); setItem(sample); break
      }
      setStep((step + 1) % 5)
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const actions = [encrypt, exportLabel, clear, restore, again]
  return (
    <div className={styles.grid}>
      <div>
        <small>SEEDVAULT / DEMO</small>
        <h2>{title}</h2>
        <p>{note}</p>
        <code>PBKDF2 · SHA-256 · 310,000<br/>AES-256-GCM · v1<br/>DEMO PASSWORD · {demoPassword}</code>
      </div>
      <div className={styles.card}>
        <small>◈　SeedVault　 /　0{step + 1} — 05</small>
        <div aria-live="polite">
          {step === 4 && <strong>✓ {success}</strong>}
          <output>{step === 1 || step === 2 ? JSON.parse(item).payload : item || empty}</output>
          {step === 3 && <p>{retained}</p>}
          {failed && <p role="alert">{error}</p>}
        </div>
        {step === 2 && <>
          <QRCodeSVG value={copy} size={304} marginSize={4} level="M" title="SeedVault DEMO QR"/>
          <a download="seedvault-demo.json" href={'data:application/json;charset=utf-8,' + encodeURIComponent(copy)}>{save} ↓</a>
        </>}
        <button type="button" disabled={busy} onClick={advance}>{busy ? '…' : actions[step]} →</button>
      </div>
    </div>
  )
}
