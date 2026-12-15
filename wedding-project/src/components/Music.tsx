import { useEffect, useRef, useState } from 'react'
import { wedding as w } from '../config/wedding'
import { asset } from '../lib/utils'
import { useL } from '../lib/lang'
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global { interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void } }
const loadYT = () => new Promise<any>((res, rej) => {
  if (window.YT?.Player) return res(window.YT)
  const t = setTimeout(() => rej(new Error('timeout')), 6000)
  window.onYouTubeIframeAPIReady = () => { clearTimeout(t); res(window.YT) }
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { clearTimeout(t); rej(new Error('blocked')) }; document.head.appendChild(s)
})
export default function Music() {
  const { ui } = useL()
  const a = useRef<HTMLAudioElement>(null), host = useRef<HTMLDivElement>(null), yt = useRef<any>(null)
  const [on, setOn] = useState(false), [ytReady, setYtReady] = useState(false)
  useEffect(() => {
    if (!w.music.youtube) return
    let dead = false
    loadYT().then((YT) => { if (dead || !host.current) return
      yt.current = new YT.Player(host.current, { width: 200, height: 200, videoId: w.music.youtube,
        playerVars: { controls: 0, playsinline: 1, rel: 0, start: w.music.startSeconds, loop: 1, playlist: w.music.youtube },
        events: { onReady: () => setYtReady(true), onError: () => setYtReady(false),
          onStateChange: (e: any) => { if (e.data === 1) setOn(true); if (e.data === 2) setOn(false) } } }) }).catch(() => setYtReady(false))
    return () => { dead = true }
  }, [])
  useEffect(() => { const f = () => { yt.current?.pauseVideo?.(); a.current?.pause(); setOn(false) }; window.addEventListener('wedding:pause-music', f); return () => window.removeEventListener('wedding:pause-music', f) }, [])
  if (!w.music.src && !w.music.youtube) return null
  const toggle = () => {
    if (ytReady && yt.current) { if (on) yt.current.pauseVideo(); else yt.current.playVideo(); return }
    const el = a.current; if (!el) return
    if (on) { el.pause(); setOn(false) } else el.play().then(() => setOn(true)).catch(() => {})
  }
  return (<>
    {w.music.src && <audio ref={a} src={asset(w.music.src)} loop preload="none" />}
    <div aria-hidden style={{ position: 'fixed', left: -9999, top: 0, width: 200, height: 200, overflow: 'hidden' }}><div ref={host} /></div>
    <button onClick={toggle} aria-pressed={on} aria-label={on ? ui.pause : ui.play} className="btn fixed bottom-4 right-4 z-50 !bg-ivory/90 !px-4 !py-2 backdrop-blur-sm">{on ? ui.pause : ui.play}</button>
  </>)
}
