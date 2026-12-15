import { wedding, type EventInfo } from '../config/wedding'
export const EASE = [0.22, 1, 0.36, 1] as const
export const asset = (p: string) => (p.startsWith('data:') || p.startsWith('http') ? p : import.meta.env.BASE_URL + p)
const pad = (n: number) => String(n).padStart(2, '0')
export const eventMoment = (e: EventInfo) => new Date(`${e.date}T${e.start}:00${wedding.timeZoneOffset}`)
export const fmtDate = (d: string, lang = 'en') =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const fmtTime = (t: string, lang = 'en') => { if (lang === 'ml') return new Date(`2000-01-01T${t}:00Z`).toLocaleTimeString('ml-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }); const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}` }
export const youtubeId = (u: string) => u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1] ?? ''
