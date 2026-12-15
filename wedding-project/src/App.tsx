import { Fragment, type ReactElement } from 'react'
import { wedding as w } from './config/wedding'
import { SectionBridge } from './components/ui'
import Welcome from './components/Welcome'
import Invitation from './components/Invitation'
import Families from './components/Families'
import Film from './components/Film'
import Rsvp from './components/Rsvp'
import Closing from './components/Closing'
import Moments from './components/Moments'
import PetalFall from './components/PetalFall'
import Music from './components/Music'
import { LangProvider, LangToggle } from './lib/lang'
const map: Record<string, { el: ReactElement; top: string; bottom: string }> = {
  welcome: { el: <Welcome />, top: '#FBF8F1', bottom: '#FBF8F1' },
  invitation: { el: <Invitation />, top: '#FBF8F1', bottom: '#FBF8F1' },
  families: { el: <Families />, top: '#F5EDDE', bottom: '#F5EDDE' },
  film: { el: <Film />, top: '#2a211b', bottom: '#2a211b' },
  rsvp: { el: <Rsvp />, top: '#FBF8F1', bottom: '#FBF8F1' },
  closing: { el: <Closing />, top: '#22160c', bottom: '#22160c' },
  moments: { el: <Moments />, top: '#22160c', bottom: '#22160c' },
}
function Page() {
  const list = w.sectionOrder.filter((k) => map[k] && (k !== 'film' || w.film.videos.length > 0))
  return <main><LangToggle />{w.petals && <PetalFall />}<Music />{list.map((k, i) => (
    <Fragment key={k}>
      {i > 0 && k !== 'closing' && k !== 'moments' && <SectionBridge from={map[list[i - 1]].bottom} to={map[k].top} />}
      {map[k].el}
    </Fragment>))}</main>
}
export default function App() { return <LangProvider><Page /></LangProvider> }
