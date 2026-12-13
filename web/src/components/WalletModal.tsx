import type { Wallet } from '@wallet-standard/base'
import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { WALLETS, connect, installed, isMobile, onWalletsChange, openInWallet, type WalletInfo } from '../lib/wallets'
import { Close } from './icons'

type Props = { onClose: () => void; onConnected: (id: string, address: string, w: Wallet) => void }

export function WalletModal({ onClose, onConnected }: Props) {
  const { t } = useI18n()
  const [found, setFound] = useState(installed)
  const [busy, setBusy] = useState<WalletInfo | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => onWalletsChange(() => setFound(installed())), [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [onClose])

  async function pick(info: WalletInfo) {
    const w = found.get(info.id)
    if (!w) {
      window.open((isMobile() && openInWallet(info.id)) || info.url, '_blank', 'noopener')
      return
    }
    setBusy(info)
    setErr('')
    try {
      const address = await connect(w)
      onConnected(info.id, address, w)
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e))
      setBusy(null)
    }
  }

  return (
    <div className="modal-back" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="wallet-title">
        <header>
          <h3 id="wallet-title">{busy ? busy.name : t('wallet.title')}</h3>
          <button className="icon-btn" onClick={onClose} aria-label={t('wallet.close')}><Close /></button>
        </header>
        {busy ? (
          <div className="connecting" role="status">
            <div className="orbit"><img src={busy.icon} alt="" /></div>
            <p>{t('wallet.connecting', { w: busy.name })}</p>
          </div>
        ) : (
          <ul className="wlist">
            {WALLETS.map((w, i) => (
              <li key={w.id}>
                <button className="wbtn" onClick={() => pick(w)} autoFocus={i === 0}>
                  <img src={w.icon} alt="" />
                  <span>{w.name}</span>
                  <small className={found.has(w.id) ? 'on' : ''}>{found.has(w.id) ? t('wallet.detected') : t('wallet.get')}</small>
                </button>
              </li>
            ))}
          </ul>
        )}
        {err && <p className="werr" role="alert">{err}</p>}
        <p className="fine">{t('wallet.note')}</p>
      </div>
    </div>
  )
}
