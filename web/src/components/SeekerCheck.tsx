import type { Wallet } from '@wallet-standard/base'
import { useRef, useState, type FormEvent } from 'react'
import { useI18n } from '../i18n'
import { checkSeeker } from '../lib/api'
import { short } from '../lib/format'
import type { SeekerResult } from '../lib/types'
import { disconnect } from '../lib/wallets'
import { No, Yes } from './icons'
import { WalletModal } from './WalletModal'

export function SeekerCheck() {
  const { t } = useI18n()
  const [modal, setModal] = useState(false)
  const [address, setAddress] = useState<string | null>(null)
  const [paste, setPaste] = useState('')
  const [checking, setChecking] = useState(false)
  const [result, setResult] = useState<SeekerResult | null>(null)
  const [err, setErr] = useState('')
  const active = useRef<Wallet | undefined>(undefined)

  async function run(addr: string) {
    setChecking(true)
    setResult(null)
    setErr('')
    try {
      setResult(await checkSeeker(addr))
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e))
    } finally {
      setChecking(false)
    }
  }

  function connected(_id: string, addr: string, w: Wallet) {
    active.current = w
    setAddress(addr)
    setModal(false)
    run(addr)
  }

  async function leave() {
    await disconnect(active.current)
    active.current = undefined
    setAddress(null)
    setResult(null)
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    const a = paste.trim()
    if (a) { setAddress(null); run(a) }
  }

  const found = result?.seeker

  return (
    <section className="check" id="check">
      <div className="wrap">
        <div className="reveal">
          <div className="section-head">
            <h2>{t('check.title')}</h2>
            <p className="lede">{t('check.body')}</p>
          </div>
          <div className="check-box">
            {address ? (
              <div className="connected">
                <span className="addr">{short(address, 6)}</span>
                <button className="btn small" onClick={leave}>{t('check.disconnect')}</button>
              </div>
            ) : (
              <button className="btn primary" onClick={() => setModal(true)}>{t('check.connect')}</button>
            )}
            <form onSubmit={submit}>
              <input value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={t('check.paste')} aria-label={t('check.paste')} spellCheck={false} autoComplete="off" />
              <button className="btn small ink" type="submit">{t('check.go')}</button>
            </form>
            {checking && <p className="mono note" role="status">{t('check.checking')}</p>}
            {result && (
              <div className={`result ${found ? 'yes' : 'no'}`} role="status">
                {found ? <Yes /> : <No />}
                <span>{found ? t('check.yes', { n: result.memberNumber || '?' }) : t('check.no')}</span>
              </div>
            )}
            {err && <p className="werr" role="alert">{err}</p>}
          </div>
        </div>
        <div className={`sgt-card${found ? ' found' : ''}`} aria-hidden="true">
          <span className="mono">SEEKER GENESIS TOKEN</span>
          <b>{found ? `#${result?.memberNumber}` : '#——'}</b>
          <span className="mono">{result ? short(result.wallet, 6) : 'mainnet · read only'}</span>
        </div>
      </div>
      {modal && <WalletModal onClose={() => setModal(false)} onConnected={connected} />}
    </section>
  )
}
