import { Notice } from '../components/Notice'
import { useState } from 'react'
import { longDate, useLang, useT, type T } from '../i18n'
import { TOWN } from '../town'
import type { Topic } from '../town/types'
import { TranscriptStatus } from '../components/LatestSession'
import { Calc } from '../smart/tool'
import { Chips, Figures, Search, type AppDef, type View } from './Frame'
import { byBody } from '../town/words'

const C = TOWN.council!
const L = C.latest
const SOURCE: T = C.gazette.label ?? { mk: `Службен гласник ${C.gazette.n}`, en: `Official Gazette ${C.gazette.n}` }
const TOPICS: Record<Topic, T> = {
  money: { mk: 'Пари', en: 'Money' }, planning: { mk: 'Урбанизам', en: 'Planning' }, kids: { mk: 'Деца и училишта', en: 'Children and schools' },
  transport: { mk: 'Превоз', en: 'Transport' }, culture: { mk: 'Култура и наследство', en: 'Culture and heritage' }, other: { mk: 'Друго', en: 'Other' },
}

function Latest() {
  const t = useT()
  const { lang } = useLang()
  const [mine, setMine] = useState<'all' | 'you'>('all')
  const points = L!.points.filter((p) => mine === 'all' || p.you)
  return (
    <>
      <Figures items={[
        { n: `${L!.n}.`, label: t({ mk: `седница, ${longDate(L!.held, lang)}`, en: `session, ${longDate(L!.held, lang)}` }) },
        { n: L!.agendaItems, label: t({ mk: 'точки на дневен ред', en: 'agenda items' }) },
        { n: L!.points.filter((p) => p.you).length, label: t({ mk: 'што директно засегаат жители', en: 'that directly affect residents' }) },
      ]} />
      <Chips label={t({ mk: 'Прикажете', en: 'Show' })} value={mine} onChange={setMine} options={[{ v: 'all', l: t({ mk: 'Сè', en: 'Everything' }) }, { v: 'you', l: t({ mk: 'Само што ме засега', en: 'Only what affects me' }) }]} />
      <ol className="cards2 cards2--wide">
        {points.map((p, i) => <li key={i} className="card2"><p className="decision">{t(p.plain)}</p>{p.you && <p className="you"><strong>{t({ mk: 'Ве засегнува:', en: 'Affects you:' })}</strong> {t(p.you)}</p>}</li>)}
      </ol>
      <p><a href={L!.url} target="_blank" rel="noreferrer">{t(byBody({ mk: 'Резимето на општината (вест)', en: 'The municipality’s own summary (news post)' }, { mk: 'Резимето на градот (вест)', en: 'The City’s own summary (news post)' }))}</a></p>
    </>
  )
}

function Decisions() {
  const t = useT()
  const { lang } = useLang()
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState<Topic | 'all'>('all')
  const used = (Object.keys(TOPICS) as Topic[]).filter((k) => C.decisions.some((d) => d.topic === k))
  const needle = q.trim().toLowerCase()
  const list = C.decisions.filter(
    (d) =>
      (topic === 'all' || d.topic === topic) &&
      (!needle || [d.title, d.plain.mk, d.plain.en, d.you?.mk ?? '', d.you?.en ?? ''].some((s) => s.toLowerCase().includes(needle))),
  )
  return (
    <>
      <Calc id="odluki-h" title={{ mk: 'Најдете одлука', en: 'Find a decision' }}>
      <div className="toolbar">
        <Search label={t({ mk: 'Пребарајте (на пр. градинка, улица, автобус)', en: 'Search (e.g. kindergarten, street, bus)' })} value={q} onChange={setQ} />
        <Chips label={t({ mk: 'Тема', en: 'Topic' })} value={topic} onChange={setTopic} options={[{ v: 'all', l: t({ mk: 'Сите', en: 'All' }) }, ...used.map((k) => ({ v: k, l: t(TOPICS[k]) }))]} />
      </div>
      </Calc>
      <p className="muted" aria-live="polite">{C.gazette.label ? t({ mk: `${list.length} точки од седницата на ${longDate(C.gazette.session, lang)}`, en: `${list.length} items from the session of ${longDate(C.gazette.session, lang)}` }) : t({ mk: `${list.length} одлуки од седницата на ${longDate(C.gazette.session, lang)}`, en: `${list.length} decisions from the session of ${longDate(C.gazette.session, lang)}` })}</p>
      <ul className="cards2 cards2--wide">
        {list.map((d) => (
          <li key={d.n} className="card2">
            <p className="tag">{t(TOPICS[d.topic])}</p>
            <p className="decision">{t(d.plain)}</p>
            {d.you && <p className="you"><strong>{t({ mk: 'Ве засегнува:', en: 'Affects you:' })}</strong> {t(d.you)}</p>}
            <details><summary>{t({ mk: 'Официјален наслов', en: 'Official title' })}</summary><p lang="mk">{d.n}. {d.title}</p><a href={C.gazette.url} target="_blank" rel="noreferrer">{t(SOURCE)}</a></details>
          </li>
        ))}
      </ul>
      <Notice kind="care">
        {(C.routineCount || C.hiddenPaymentsCount) ? <p>{t({ mk: `Во истиот гласник има и ${C.routineCount ?? 0} рутински одобренија и ${C.hiddenPaymentsCount ?? 0} решенија за исплата, повеќето на физички лица со полно име. Тие имиња не ги објавуваме.`, en: `The same gazette also has ${C.routineCount ?? 0} routine approvals and ${C.hiddenPaymentsCount ?? 0} payment decisions, most to private individuals named in full. Those names are not republished.` })}</p> : null}
        <p>{t({ mk: 'Речениците на разбирлив јазик ги напишавме за овој пример. Правно важи само официјалниот текст.', en: 'The plain-language sentence is written for this example. Only the official text is binding.' })}</p>
      </Notice>
    </>
  )
}

function Status() {
  const t = useT()
  return (
    <>
      <TranscriptStatus heading="h2" />
      {/* without a table of the latest session, the town says in one paragraph what was found */}
      {!C.latest?.status && TOWN.notes?.sessionsMeasured && <p>{t(TOWN.notes.sessionsMeasured)}</p>}
      <p className="btnrow">
        {C.sessionsPage && <a className="utrecht-button utrecht-button--subtle" href={C.sessionsPage} target="_blank" rel="noreferrer">{t({ mk: 'Снимките на општинската страница', en: 'The recordings on the municipal site' })}</a>}
      </p>
    </>
  )
}

const views: View[] = [
  ...(L ? [{ id: 'sednica', icon: 'bank-fill', label: { mk: 'Последна седница', en: 'Latest session' }, title: { mk: 'Што одлучи Советот', en: 'What the council decided' }, lead: byBody({ mk: 'Точките се земени само од веста што општината ја објавила по седницата.', en: 'The points are taken only from the municipality’s news post published after the session.' }, { mk: 'Точките се земени само од веста на градот, објавена по седницата.', en: 'The points are taken only from the City’s news post published after the session.' }), Page: Latest }] : []),
  { id: 'odluki', icon: 'search', label: { mk: 'Сите одлуки', en: 'All decisions' }, title: { mk: 'Секоја одлука во една реченица', en: 'Every decision in one sentence' }, Page: Decisions },
  { id: 'sostojba', icon: 'dash-circle', label: { mk: 'Што недостасува', en: 'What is missing' }, title: { mk: 'Што има, а што недостасува', en: 'What exists and what is missing' }, Page: Status },
]

export const council: AppDef = {
  id: 'sovet', icon: 'bank-fill', name: { mk: 'Што одлучи Советот', en: 'What the council decided' },
  source: { label: SOURCE, href: C.gazette.url },
  views,
}
