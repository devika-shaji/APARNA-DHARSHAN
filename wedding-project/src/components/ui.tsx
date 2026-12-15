import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { EASE } from '../lib/utils'
export const Heart = ({ size = 14, className = '', fill = false }: { size?: number; className?: string; fill?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" />
  </svg>)
export const Reveal = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease: EASE }}>{children}</motion.div>)
const HX = [8, 24, 42, 63, 80, 92]
export function SectionBridge({ from, to }: { from: string; to: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  return (
    <div ref={ref} aria-hidden="true" className="relative h-32 -mt-px overflow-hidden" style={{ background: `linear-gradient(${from}, ${to})` }}>
      {HX.map((x, i) => <BridgeHeart key={i} p={p} x={x} i={i} />)}
    </div>)
}
function BridgeHeart({ p, x, i }: { p: ReturnType<typeof useSpring>; x: number; i: number }) {
  const y = useTransform(p, [0, 1], [110 - i * 6, -30 - i * 8]); const o = useTransform(p, [0, 0.3, 0.7, 1], [0, 0.7, 0.7, 0])
  return <motion.span className="absolute text-gold" style={{ left: `${x}%`, top: 0, y, opacity: o }}><Heart size={9 + (i % 3) * 3} /></motion.span>
}
