import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useL } from '../lib/lang'
import { asset, EASE } from '../lib/utils'
export default function Moments() {
  const { w, ui } = useL()
  const imgs = w.gallery.images, [open, setOpen] = useState<number | null>(null)
  useEffect(() => { if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') setOpen((i) => ((i ?? 0) + 1) % imgs.length); if (e.key === 'ArrowLeft') setOpen((i) => ((i ?? 0) + imgs.length - 1) % imgs.length) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open, imgs.length])
  const step = (d: number) => setOpen((i) => ((i ?? 0) + d + imgs.length) % imgs.length)
  return (
    <section id="moments" className="bg-choc px-5 py-20 text-center text-[#f3e9d6]">
      <h2 className="mx-auto max-w-md text-3xl italic">{w.gallery.title}</h2>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-3">
        {imgs.map((s, i) => (
          <motion.button key={s + i} className="group relative aspect-[4/5] overflow-hidden" aria-label={`Open photo ${i + 1}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: EASE }} onClick={() => setOpen(i)}>
            <img src={asset(s)} alt="" loading="lazy" className="h-full w-full object-cover" /><span className="absolute inset-0 bg-choc/0 transition group-hover:bg-choc/30" /></motion.button>))}
      </div>
      <AnimatePresence>{open !== null && (
        <motion.div role="dialog" aria-modal className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          drag="x" dragSnapToOrigin onDragEnd={(_, i) => { if (i.offset.x < -60) step(1); if (i.offset.x > 60) step(-1) }}>
          <img src={asset(imgs[open])} alt="" className="max-h-[82vh] max-w-full object-contain" />
          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3">
            <button className="btn !text-[#f3e9d6]" onClick={() => step(-1)}>{ui.prev}</button><button className="btn !text-[#f3e9d6]" onClick={() => step(1)}>{ui.next}</button>
            <a className="btn !text-[#f3e9d6] no-underline" href={asset(imgs[open])} download>{ui.download}</a><button className="btn !text-[#f3e9d6]" onClick={() => setOpen(null)}>{ui.close}</button></div>
        </motion.div>)}</AnimatePresence>
    </section>)
}
