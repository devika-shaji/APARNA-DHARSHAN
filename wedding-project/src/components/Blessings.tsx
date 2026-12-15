import { useRef, useState } from 'react'
import { useL } from '../lib/lang'
import { Reveal } from './ui'
const ENDPOINT = (import.meta.env.VITE_RSVP_ENDPOINT as string) || ''
export default function Blessings() {
  const { ui } = useL(), t0 = useRef(Date.now())
  const [f, setF] = useState({ name: '', message: '', website: '' }), [done, setDone] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  async function send() {
    if (!ENDPOINT) { setErr(ui.previewOnly); return }
    setBusy(true); setErr('')
    try {
      const j = await (await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ action: 'blessing', ...f, elapsedMs: Date.now() - t0.current }) })).json()
      if (!j.ok) throw new Error(j.error); setDone(true)
    } catch (e) { setErr((e as Error).message === 'too_fast' ? ui.tooFast : ui.failed) }
    setBusy(false)
  }
  return (
    <Reveal className="mx-auto mt-10 max-w-md rounded-sm border border-gold/40 px-6 py-8">
      <p className="label text-gold">{ui.blessTitle}</p><p className="mt-2 italic text-ink/75">{ui.blessSub}</p>
      {done ? <p className="mt-6 text-xl">{ui.blessThanks}</p> : <>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />
        <input className="field mt-5" maxLength={80} placeholder={ui.yourName} aria-label={ui.yourName} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <textarea className="field mt-4 !text-base" rows={3} maxLength={400} placeholder={ui.blessMsg} aria-label={ui.blessMsg} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className="btn mt-6" disabled={busy || !f.name.trim() || !f.message.trim()} onClick={send}>{busy ? ui.sending : ui.blessSend}</button>
        {err && <p role="alert" className="mt-4 text-base text-[#8a3a2a]">{err}</p>}</>}
    </Reveal>)
}
