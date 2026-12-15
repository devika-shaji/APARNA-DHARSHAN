import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { type EventInfo } from '../config/wedding'
import { useL } from '../lib/lang'
import { EASE, eventMoment, fmtDate, fmtTime } from '../lib/utils'
import { wedding as base } from '../config/wedding'
function QR({ url }: { url: string }) {
  const { ui } = useL()
  const [src, setSrc] = useState('')
  useEffect(() => { QRCode.toDataURL(url, { margin: 1, width: 220, color: { dark: '#3a2e22', light: '#00000000' } }).then(setSrc) }, [url])
  return src ? <img src={src} alt={ui.scan} width={92} height={92} className="mx-auto mt-4" /> : null
}
function Card({ e, side }: { e: EventInfo; side: 'l' | 'r' }) {
  const { ui, lang, w } = useL()
  const iso = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const start = eventMoment(e), end = new Date(`${e.date}T${e.end}:00${base.timeZoneOffset}`)
  const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${e.title}: ${w.couple.first} & ${w.couple.second}`)}&dates=${iso(start)}/${iso(end)}&location=${encodeURIComponent(`${e.venue}, ${e.town}`)}&details=${encodeURIComponent(e.map)}`
  const site = ((import.meta.env.VITE_SITE_URL as string) || location.origin + location.pathname)
  const wa = `https://wa.me/?text=${encodeURIComponent(ui.waText({ title: e.title, names: `${w.couple.first} & ${w.couple.second}`, date: fmtDate(e.date, lang), time: fmtTime(e.start, lang), place: `${e.venue}, ${e.town}`, map: e.map, site }))}`
  return (
    <motion.article className="mx-auto w-full max-w-sm rounded-sm border border-gold/40 bg-ivory/80 px-6 py-8 text-center" initial={{ opacity: 0, x: side === 'l' ? -70 : 70 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease: EASE }}>
      <p className="label text-gold">{e.title}</p>
      <p className="mt-3 text-2xl font-medium">{fmtDate(e.date, lang)}</p>
      {e.malayalamDate && <p className="text-ink/75">{e.malayalamDate}</p>}
      <p className="mt-1">{fmtTime(e.start, lang)} – {fmtTime(e.end, lang)}</p>
      {e.auspicious && <p className="italic text-gold">{e.auspicious}: {fmtTime(e.start, lang)} – {fmtTime(e.end, lang)}</p>}
      <p className="mt-4 text-xl font-medium">{e.venue}</p><p className="text-ink/75">{e.town}</p>
      <a className="btn mt-5 inline-block no-underline" href={e.map} target="_blank" rel="noreferrer">{ui.openMap}</a>
      <div className="mt-4 flex flex-wrap justify-center gap-2"><a className="btn no-underline" href={cal} target="_blank" rel="noreferrer">{ui.addCal}</a><a className="btn no-underline" href={wa} target="_blank" rel="noreferrer">{ui.shareWa}</a></div>
      <QR url={e.map} />
    </motion.article>)
}
function Branch({ flip, p }: { flip?: boolean; p: ReturnType<typeof useSpring> }) {
  const len = useTransform(p, [0.05, 0.6], [0, 1]); const leaf = useTransform(p, [0.4, 0.75], [0, 1])
  return (
    <svg viewBox="0 0 160 300" className="h-56 w-28 sm:h-72 sm:w-40" style={{ transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden fill="none">
      <motion.path d="M4 296 C 40 230, 50 150, 120 90 S 150 20, 156 6" stroke="#b8975a" strokeWidth="1.6" strokeLinecap="round" style={{ pathLength: len }} />
      {[[40, 215, -30], [62, 160, -50], [88, 118, -20], [118, 82, -60], [140, 40, -40]].map(([x, y, r], i) => (
        <motion.path key={i} d="M0 0 C 8 -10, 22 -10, 30 0 C 22 10, 8 10, 0 0z" fill="#b8975a" fillOpacity=".25" stroke="#b8975a" strokeWidth="1" transform={`translate(${x} ${y}) rotate(${r})`} style={{ opacity: leaf }} />))}
    </svg>)
}
export default function Invitation() {
  const { w } = useL()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center center'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25 }); const line = useTransform(p, [0.6, 1], [0, 1])
  return (
    <section ref={ref} id="invitation" className="bg-ivory px-5 py-20">
      <div className="mx-auto flex max-w-3xl justify-between"><Branch p={p} /><Branch p={p} flip /></div>
      <div className="mx-auto -mt-16 grid max-w-3xl gap-6 sm:grid-cols-2 sm:items-start"><Card e={w.reception} side="l" /><Card e={w.ceremony} side="r" /></div>
      <svg viewBox="0 0 200 4" className="mx-auto mt-12 w-48" aria-hidden><motion.path d="M0 2H200" stroke="#b8975a" strokeWidth="1" style={{ pathLength: line }} /></svg>
    </section>)
}

