import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
const TINTS: [string, string, string][] = [['#a3122a', '#7d0b1f', '#c9344a'], ['#f2a7b8', '#d9788f', '#fbd0da'], ['#fffaf0', '#e9dcc6', '#ffffff']]
// Draws one rose-petal sprite: a heart-shaped body with a soft curl highlight and a darker base.
function sprite(tint: [string, string, string], seed: number) {
  const s = 64, c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d')!
  const k = 0.82 + (seed % 4) * 0.08, bend = ((seed % 3) - 1) * 4
  g.translate(s / 2, s / 2); g.scale(k, 1)
  g.beginPath(); g.moveTo(0, 28); g.bezierCurveTo(-30 + bend, 18, -30, -14, -12, -26); g.bezierCurveTo(-6, -30, -2, -26, 0, -20); g.bezierCurveTo(2, -26, 6, -30, 12, -26); g.bezierCurveTo(30, -14, 30 + bend, 18, 0, 28); g.closePath()
  const grad = g.createRadialGradient(0, 22, 2, 0, 0, 34); grad.addColorStop(0, tint[1]); grad.addColorStop(0.55, tint[0]); grad.addColorStop(1, tint[2]); g.fillStyle = grad; g.fill()
  g.save(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-18, -14); g.quadraticCurveTo(-2, -4 + bend, 14, -18); g.stroke()
  g.strokeStyle = 'rgba(0,0,0,.10)'; g.lineWidth = 1; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(i * 9, 4, i * 12, -18); g.stroke() } g.restore()
  return c
}
type P = { x: number; y: number; v: number; sw: number; ph: number; r: number; vr: number; size: number; img: HTMLCanvasElement }
export default function PetalFall() {
  const ref = useRef<HTMLCanvasElement>(null), reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const cv = ref.current!, ctx = cv.getContext('2d')!, dpr = Math.min(devicePixelRatio || 1, 2)
    const sprites = TINTS.flatMap((t) => [...Array(8)].map((_, i) => sprite(t, i)))
    const petals: P[] = []; let W = 0, H = 0, last = performance.now(), lastY = scrollY, acc = 0, raf = 0
    const resize = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const spawn = () => { const big = W >= 768; petals.push({ x: Math.random() * W, y: -24, v: 25 + Math.random() * 20, sw: 14 + Math.random() * 22, ph: Math.random() * 6.28, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.7,
      size: (big ? 14 : 11) + Math.random() * 6, img: sprites[Math.floor(Math.random() * sprites.length)] }) }
    const onScroll = () => { const d = scrollY - lastY; lastY = scrollY; if (d <= 0) return; acc += d
      if (acc > 260 && petals.length < 12) { acc = 0; spawn(); if (Math.random() < 0.4 && petals.length < 12) spawn() } }
    const tick = (t: number) => { const dt = Math.min((t - last) / 1000, 0.05); last = t; ctx.clearRect(0, 0, W, H)
      for (let i = petals.length - 1; i >= 0; i--) { const p = petals[i]; p.y += p.v * dt; p.ph += dt * 0.9; p.r += p.vr * dt
        const prog = p.y / H; if (prog > 1.02) { petals.splice(i, 1); continue }
        ctx.globalAlpha = prog < 0.5 ? 0.9 : Math.max(0, 0.9 * (1 - (prog - 0.5) / 0.5))
        ctx.save(); ctx.translate(p.x + Math.sin(p.ph) * p.sw, p.y); ctx.rotate(p.r); ctx.scale(1, 0.75 + 0.25 * Math.cos(p.ph * 1.3)); ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size); ctx.restore() }
      raf = requestAnimationFrame(tick) }
    resize(); addEventListener('resize', resize); addEventListener('scroll', onScroll, { passive: true }); raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('scroll', onScroll) }
  }, [reduce])
  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 40 }} />
}
