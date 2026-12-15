import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useL } from '../lib/lang'
import { asset, EASE, fmtDate } from '../lib/utils'
import { Heart } from './ui'
const graphemes = (t: string) => Array.from(new Intl.Segmenter().segment(t), (s) => s.segment)
const Letters = ({ text, delay }: { text: string; delay: number }) => (
  <span className="inline-block nw" aria-label={text}>{graphemes(text).map((c, i) => (
    <motion.span key={i} aria-hidden className="inline-block" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: delay + i * 0.06, ease: EASE }}>{c === ' ' ? '\u00a0' : c}</motion.span>))}</span>)
export default function Welcome() {
  const { w, lang } = useL()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28 })
  const colour = useTransform(p, [0.05, 0.75], [0, 1]), scale = useTransform(p, [0, 1], [1.02, 1.16]), y = useTransform(p, [0, 1], ['0%', '8%'])
  const cue = useTransform(p, [0, 0.12], [1, 0]), textOut = useTransform(p, [0.7, 0.95], [1, 0])
  const { couple: c } = w
  return (
    <section ref={ref} id="welcome" className="relative h-[190vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-ivory grain">
        <motion.div className="absolute inset-0" style={{ scale, y }}>
          <img src={asset(w.photos.heroBw)} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 32%' }} />
          <motion.img src={asset(w.photos.heroColor)} alt="Aparna and Dharshan" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 32%', opacity: colour }} />
        </motion.div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(251,248,241,.96) 0%, rgba(251,248,241,.82) 30%, rgba(251,248,241,0) 62%)' }} />
        {[12, 30, 52, 72, 88].map((x, i) => (
          <motion.span key={i} className="absolute bottom-0 text-gold" style={{ left: `${x}%` }} initial={{ y: 0, opacity: 0 }} animate={{ y: [0, -520 - i * 40], opacity: [0, 0.7, 0] }}
            transition={{ duration: 9 + i * 1.5, repeat: Infinity, delay: i * 1.7, ease: 'easeOut' }}><Heart size={10 + (i % 3) * 3} /></motion.span>))}
        <motion.div className="absolute inset-x-0 bottom-[14vh] px-5 text-center" style={{ opacity: textOut }}>
          <motion.p className="label text-ink/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1.2 }}>{w.eyebrow}</motion.p>
          <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.08] font-medium sm:text-6xl md:text-7xl">
            <Letters text={`${c.first} ${c.firstInitial}`} delay={0.6} /><br />
            <motion.span className="text-gold italic" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, duration: 1, ease: EASE }}>&amp;</motion.span><br />
            <Letters text={`${c.second} ${c.secondInitial}`} delay={1.8} />
          </h1>
          <motion.p className="mx-auto mt-4 max-w-md italic text-ink/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1.2 }}>{w.welcomeLine}</motion.p>
          <motion.p className="label mt-3 text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.3, duration: 1.2 }}>{fmtDate(w.ceremony.date, lang)}</motion.p>
        </motion.div>
        <motion.div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-gold" style={{ opacity: cue }} aria-hidden>
          <div className="h-8 w-px bg-gold/60" /><motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 2.4, repeat: Infinity }}><Heart size={16} /></motion.div><div className="h-3" />
        </motion.div>
      </div>
    </section>)
}
