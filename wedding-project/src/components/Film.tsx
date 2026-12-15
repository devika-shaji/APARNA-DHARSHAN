import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useL } from '../lib/lang'
import { asset } from '../lib/utils'
import { Heart } from './ui'
export default function Film() {
  const { w, ui } = useL(), clips = w.film.videos
  const ref = useRef<HTMLElement>(null), vid = useRef<HTMLVideoElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'start 30%'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const clip = useTransform(p, [0, 1], [24, 0]), clipPath = useTransform(clip, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 4px)`)
  const [i, setI] = useState(0), [started, setStarted] = useState(false)
  if (!clips.length) return null
  const c = clips[i]
  return (
    <section ref={ref} id="film" className="relative overflow-hidden bg-[#2a211b] px-4 py-20 text-center text-[#f3e9d6] grain">
      <p className="label text-gold">{w.film.eyebrow}</p><h2 className="mt-3 text-3xl italic sm:text-4xl">{w.film.title}</h2>
      <motion.div className="relative mx-auto mt-10 bg-black" style={{ clipPath, aspectRatio: String(c.ratio), width: `min(100%, ${70 * c.ratio}vh)` }}>
        <video key={i} ref={vid} src={asset(c.src)} poster={asset(c.poster)} controls={started} playsInline preload="metadata" className="h-full w-full object-contain" onEnded={() => setStarted(false)} onPlay={() => window.dispatchEvent(new Event('wedding:pause-music'))} />
        {!started && (
          <button aria-label={ui.playVideo} onClick={() => { setStarted(true); vid.current?.play() }} className="absolute inset-0 flex items-center justify-center bg-black/20" style={{ cursor: 'pointer', border: 0 }}>
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#f3e9d6]/80 text-[#f3e9d6]">
              <motion.span className="absolute inset-0 rounded-full border border-gold" animate={{ scale: [1, 1.7], opacity: [0.8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }} />
              <Heart size={22} fill />
            </span>
          </button>)}
      </motion.div>
      {clips.length > 1 && <div className="mt-5 flex justify-center gap-3">{clips.map((k, n) => (
        <button key={n} aria-label={`${ui.clip} ${n + 1}`} aria-pressed={n === i} onClick={() => { setI(n); setStarted(false) }} className="h-12 w-12 overflow-hidden rounded-sm" style={{ border: n === i ? '1px solid #b8975a' : '1px solid transparent', opacity: n === i ? 1 : 0.6, padding: 0, cursor: 'pointer', background: 'none' }}>
          <img src={asset(k.poster)} alt="" className="h-full w-full object-cover" /></button>))}</div>}
    </section>)
}
