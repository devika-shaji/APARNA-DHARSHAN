import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { wedding, ui, ml } from '../config/wedding'
export type Lang = 'en' | 'ml'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const merge = (a: any, b: any): any => { if (!b || typeof b !== 'object' || Array.isArray(b)) return b === undefined ? a : b; const o = { ...a }; for (const k in b) o[k] = merge(a?.[k], b[k]); return o }
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })
const initial = (): Lang => { try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'ml' || q === 'en') return q; const s = localStorage.getItem('lang'); if (s === 'ml' || s === 'en') return s } catch { /* storage unavailable */ } return 'en' }
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem('lang', l) } catch { /* ignore */ } }
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}
export function useL() {
  const { lang } = useContext(Ctx)
  return useMemo(() => ({ lang, ui: ui[lang], w: (lang === 'ml' ? merge(wedding, ml) : wedding) as typeof wedding }), [lang])
}
export function LangToggle() {
  const { lang, setLang } = useContext(Ctx)
  const b = (l: Lang, t: string) => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className="px-3 py-1" style={{ color: lang === l ? '#3a2e22' : '#3a2e2299', fontWeight: lang === l ? 600 : 400, cursor: 'pointer', background: 'none', border: 0 }}>{t}</button>
  return <div className="label fixed right-3 top-3 z-50 flex rounded-full border border-gold/50 bg-ivory/85 text-[.65rem] backdrop-blur-sm" style={{ paddingTop: 'env(safe-area-inset-top,0px)' }}>{b('en', 'English')}{b('ml', 'മലയാളം')}</div>
}
