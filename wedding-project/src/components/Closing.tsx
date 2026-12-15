import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useL } from '../lib/lang'
import { asset } from '../lib/utils'
import { Heart } from './ui'
export default function Closing() {
  const { w } = useL()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26 })
  const op = useTransform(p, [0, 0.3, 0.8, 1], [0, 1, 1, 0.85]), sc = useTransform(p, [0, 1], [1.06, 1]), y = useTransform(p, [0, 1], ['-3%', '3%'])
  const src = asset(w.closing.photo)
  return (
    <section ref={ref} id="closing" className="relative overflow-hidden bg-choc grain">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40" style={{ background: 'linear-gradient(#FBF8F1, rgba(251,248,241,0))' }} />
      <img src={src} alt="" aria-hidden className="absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-40 blur-2xl md:block" />
      <motion.div className="relative mx-auto max-w-[760px]" style={{ opacity: op, scale: sc, y }}>
        <div className="aspect-[4/5] md:aspect-auto md:h-[88vh]"><img src={src} alt="Aparna and Dharshan" className="h-full w-full object-cover md:object-contain" style={{ objectPosition: '50% 30%', maskImage: 'linear-gradient(to bottom, transparent 0, #000 10%, #000 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 10%, #000 80%, transparent 100%)' }} /></div>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 md:hidden" style={{ background: 'linear-gradient(to bottom, rgba(34,22,12,0), #22160c 85%)' }} />
      <div className="relative z-10 -mt-24 px-6 pb-20 text-center text-[#f3e9d6] md:-mt-40">
        <Heart className="mx-auto text-gold" size={20} /><p className="mx-auto mt-4 max-w-md text-2xl italic leading-snug" style={{ textWrap: 'pretty' }}>{w.closing.message}</p>
        <p className="label mt-6 text-gold">{w.couple.first} &amp; {w.couple.second}</p>
      </div>
    </section>)
}
