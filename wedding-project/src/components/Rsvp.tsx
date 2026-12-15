import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion } from 'motion/react'
import { wedding as w } from '../config/wedding'
import { EASE, eventMoment } from '../lib/utils'
import { useL } from '../lib/lang'
import { Heart, Reveal } from './ui'
import Blessings from './Blessings'
const ENDPOINT = (import.meta.env.VITE_RSVP_ENDPOINT as string) || ''
const SITE = (import.meta.env.VITE_SITE_URL as string) || ''
const CHOICES = ['Joyfully Accepts', 'Not Sure Yet', 'Sending Love From Afar']
const two = (n: number) => String(n).padStart(2, '0')
function Countdown() {
  const { ui } = useL()
  const [now, setNow] = useState(Date.now()); useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const d = Math.max(0, eventMoment(w.ceremony).getTime() - now), s = Math.floor(d / 1000)
  const parts: [string, number][] = [[ui.days, Math.floor(s / 86400)], [ui.hours, Math.floor(s / 3600) % 24], [ui.minutes, Math.floor(s / 60) % 60], [ui.seconds, s % 60]]
  return <div className="mt-8 flex justify-center gap-4 sm:gap-8">{parts.map(([l, v]) => <div key={l} className="w-16 text-center"><div className="text-4xl font-medium tabular-nums sm:text-5xl">{two(v)}</div><div className="label mt-1 text-[.6rem] text-gold">{l}</div></div>)}</div>
}
function Counter({ v, set }: { v: number; set: (n: number) => void }) {
  const { ui } = useL()
  const [shown, setShown] = useState(v); const prev = useRef(v)
  useEffect(() => { const c = animate(prev.current, v, { duration: 0.35, onUpdate: (x) => setShown(Math.round(x)) }); prev.current = v; return () => c.stop() }, [v])
  const b = 'btn !px-4 !py-2 text-xl'
  return <div className="mt-4 flex items-center justify-center gap-6"><button type="button" className={b} aria-label={ui.fewer} onClick={() => set(Math.max(1, v - 1))}>&minus;</button><span className="w-12 text-5xl tabular-nums">{shown}</span><button type="button" className={b} aria-label={ui.more} onClick={() => set(Math.min(w.rsvp.maxGuests, v + 1))}>+</button></div>
}
const slide = { enter: (d: number) => ({ x: d * 60, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: d * -60, opacity: 0 }) }
export default function Rsvp() {
  const { w: L, ui } = useL()
  const [step, setStep] = useState(0), [dir, setDir] = useState(1)
  const [f, setF] = useState({ name: '', status: '', guests: 1, wedding: true, reception: true, message: '', website: '' })
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [edit, setEdit] = useState<{ id: string; token: string } | null>(null)
  const t0 = useRef(Date.now())
  const go = (n: number) => { setDir(n > step ? 1 : -1); setStep(n); setErr('') }
  useEffect(() => { // private edit link: ?edit=ID&t=TOKEN
    const q = new URLSearchParams(location.search), id = q.get('edit'), token = q.get('t'); if (!id || !token || !ENDPOINT) return
    fetch(ENDPOINT, { method: 'POST', body: JSON.stringify({ action: 'get', id, token }) }).then((r) => r.json()).then((j) => {
      if (j.ok) { setEdit({ id, token }); setF((x) => ({ ...x, name: j.name, status: j.status, guests: j.guests, message: j.message, wedding: j.wedding === 'Yes', reception: j.reception === 'Yes' })); document.getElementById('rsvp')?.scrollIntoView() } }).catch(() => {})
  }, [])
  async function send() {
    if (!ENDPOINT) { setErr(ui.previewOnly); return }
    setBusy(true); setErr('')
    try {
      const body = { action: edit ? 'update' : 'submit', ...(edit ?? {}), name: f.name, status: f.status, guests: f.guests, message: f.message, website: f.website,
        wedding: f.wedding ? 'Yes' : 'No', reception: f.reception ? 'Yes' : 'No', elapsedMs: Date.now() - t0.current }
      const j = await (await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) })).json()
      if (!j.ok) throw new Error(j.error); if (j.id) setEdit({ id: j.id, token: j.token }); go(3)
    } catch (e) { setErr((e as Error).message === 'too_fast' ? ui.tooFast : ui.failed) }
    setBusy(false)
  }
  const link = edit ? `${SITE || location.origin + location.pathname}?edit=${edit.id}&t=${edit.token}#rsvp` : ''
  const going = f.status === CHOICES[0]
  return (
    <section id="rsvp" className="bg-ivory px-5 py-20 text-center">
      <Reveal><p className="label text-gold">{L.countdown.eyebrow}</p><h2 className="mt-3 text-4xl font-medium sm:text-5xl">{L.countdown.title}</h2><Countdown /></Reveal>
      <Reveal delay={0.1} className="mx-auto mt-14 max-w-md rounded-sm border border-gold/40 bg-champagne/50 px-6 py-10">
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />
        <div className="relative min-h-[17rem] overflow-hidden"><AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease: EASE }}>
            {step === 0 && <><label htmlFor="n" className="label text-gold">{ui.yourName}</label><input id="n" className="field mt-4" value={f.name} maxLength={80} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder={ui.fullName} />
              <button className="btn mt-8" disabled={!f.name.trim()} onClick={() => go(1)}>{ui.continue}</button></>}
            {step === 1 && <><p className="label text-gold">{ui.willJoin}</p><div className="mt-5 grid gap-3">{CHOICES.map((c) => (
              <motion.button key={c} type="button" whileTap={{ scale: 0.97 }} className="btn flex items-center justify-center gap-2" style={f.status === c ? { background: '#b8975a33' } : undefined} onClick={() => setF({ ...f, status: c })}>
                {f.status === c && <motion.span initial={{ scale: 0 }} animate={{ scale: [0, 1.5, 1] }} className="text-gold"><Heart size={14} fill /></motion.span>}{ui.choices[CHOICES.indexOf(c)]}</motion.button>))}</div>
              <div className="mt-6 flex justify-center gap-3"><button className="btn" onClick={() => go(0)}>{ui.back}</button><button className="btn" disabled={!f.status} onClick={() => go(going ? 2 : 4)}>{ui.continue}</button></div></>}
            {step === 2 && <><p className="label text-gold">{ui.howMany}</p><Counter v={f.guests} set={(n) => setF({ ...f, guests: n })} />
              <div className="mt-5 flex flex-wrap justify-center gap-4 text-base">{([['wedding', ui.cbCeremony], ['reception', ui.cbReception]] as const).map(([k, l]) => <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} />{l}</label>)}</div>
              <textarea className="field mt-5 !text-base" rows={2} maxLength={400} placeholder={ui.msgOpt} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
              <div className="mt-6 flex justify-center gap-3"><button className="btn" onClick={() => go(1)}>{ui.back}</button><button className="btn" disabled={busy} onClick={send}>{busy ? ui.sending : ui.send}</button></div></>}
            {step === 4 && <><p className="label text-gold">{ui.msgOpt}</p><textarea className="field mt-5 !text-base" rows={3} maxLength={400} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
              <div className="mt-6 flex justify-center gap-3"><button className="btn" onClick={() => go(1)}>{ui.back}</button><button className="btn" disabled={busy} onClick={() => { setF((x) => ({ ...x, guests: 0, wedding: false, reception: false })); send() }}>{busy ? ui.sending : ui.send}</button></div></>}
            {step === 3 && <div><div className="relative mx-auto h-16 w-16">{[...Array(8)].map((_, i) => <motion.span key={i} className="absolute left-1/2 top-1/2 text-gold" initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(i * 0.785) * 60, y: Math.sin(i * 0.785) * 60, opacity: 0 }} transition={{ duration: 1.2 }}><Heart size={10} fill /></motion.span>)}
              <motion.span className="absolute inset-0 flex items-center justify-center text-gold" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.4, repeat: Infinity }}><Heart size={40} fill /></motion.span></div>
              <p className="mt-4 text-3xl">{ui.thankYou} {f.name.split(' ')[0]}</p><p className="mt-2 text-ink/75">{ui.reached}</p>
              <p className="mt-5 text-sm text-ink/70">{ui.changeIt}</p><p className="break-all text-xs text-gold">{link}</p>
              <button className="btn mt-4" onClick={() => navigator.clipboard?.writeText(link)}>{ui.copy}</button></div>}
          </motion.div></AnimatePresence></div>
        {err && <p role="alert" className="mt-4 text-base text-[#8a3a2a]">{err}</p>}
      </Reveal>
      <Blessings />
    </section>)
}
