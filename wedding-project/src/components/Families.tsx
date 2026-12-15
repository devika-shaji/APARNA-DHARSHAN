import { useL } from '../lib/lang'
import { Reveal, Heart } from './ui'
const Names = ({ t }: { t: string }) => <>{t.split(' & ').map((n, i) => <span key={i}>{i > 0 && ' & '}<span className="nw">{n}</span></span>)}</>
export default function Families() {
  const { w, ui } = useL()
  const f = w.families
  return (
    <section id="families" className="bg-champagne px-6 py-20 text-center">
      <div className="mx-auto max-w-xl">
        <Reveal><p className="label text-gold">{f.title}</p><Heart className="mx-auto mt-3 text-gold" /></Reveal>
        <Reveal delay={0.1}><p className="mt-6 italic leading-relaxed" style={{ textWrap: 'pretty' }}>{f.text}</p></Reveal>
        <Reveal delay={0.15} className="mt-10">
          <p className="label text-ink/60">{ui.brideFam}</p>
          <p className="mt-2 text-xl font-semibold"><Names t={f.bride.parents} /></p>
          <p className="text-ink/75" style={{ textWrap: 'pretty' }}>{f.bride.address}</p>
          <p className="text-ink/75">{ui.mob}: <a href={`tel:${f.bride.phone}`} className="nw">{f.bride.phone}</a></p>
          <p className="mt-2 text-sm italic text-ink/60" style={{ textWrap: 'pretty' }}>{f.bride.note}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <p className="label text-ink/60">{ui.groomFam}</p>
          <p className="mt-2 text-xl font-semibold"><Names t={f.groom.parents} /></p>
          <p className="text-ink/75" style={{ textWrap: 'pretty' }}>{f.groom.address}</p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10"><p className="label text-ink/60">{f.sharing.label}</p><p className="mt-2 text-xl font-semibold"><Names t={f.sharing.names} /></p><Heart className="mx-auto mt-5 text-gold" /></Reveal>
      </div>
    </section>)
}
