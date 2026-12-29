import { useState } from 'react'
import { longDate, useLang, useT, type T } from '../i18n'
import { TOWN } from '../town'
import type { Decision, Topic } from '../town/types'
import { Notice } from '../components/Notice'
import { TranscriptStatus } from '../components/LatestSession'
import { Calc, Disclosure } from '../smart/tool'
import { NlIcon } from '../ui/nl'
import { byBody } from '../town/words'
import { useStepTop } from '../useStepTop'
import { Chips, Figures, Search, screen, type AppDef, type View } from './parts'
import './council.css'

/** Vote on real questions that were before the council, then see what it did. The second screen has every item by topic. */
const C = TOWN.council!
const L = C.latest
const P = C.tool
const SOURCE: { label: T; href: string } = { label: C.gazette.label ?? { mk: `Службен гласник ${C.gazette.n}`, en: `Official Gazette ${C.gazette.n}` }, href: C.gazette.url }

type Votes = { yes: number; no?: number; abstained?: number; /** present, with no vote in the minutes */ silent?: number }
type Item = Omit<Decision, 'topic'> & { group: Group; votes?: Votes; result: 'yes' | 'no' | 'unknown' }

/** The same four groups in every municipality, so that every one opens the same way. */
type Group = 'kids' | 'place' | 'money' | 'rest'
const GROUP: Record<Topic, Group> = { kids: 'kids', planning: 'place', transport: 'place', money: 'money', culture: 'rest', other: 'rest' }
const GROUPS: { id: Group; icon: string; name: T }[] = [
  { id: 'kids', icon: 'school', name: { mk: 'Деца и училишта', en: 'Children and schools' } },
  { id: 'place', icon: 'signpost-split', name: { mk: 'Улици и градба', en: 'Streets and building' } },
  { id: 'money', icon: 'coins-hand', name: { mk: 'Пари', en: 'Money' } },
  { id: 'rest', icon: 'layers', name: { mk: 'Сè друго', en: 'Everything else' } },
]

/** The vote is written at the end of the plain sentence: „Vote: 14 for, 8 against, 2 abstained.“ */
function read(d: Decision): Item {
  const said = d.plain.en.match(/ Vote: (.+)\.$/)?.[1]
  const count = (word: string) => { const m = said?.match(new RegExp(`(\\d+|none) ${word}`)); return m ? (m[1] === 'none' ? 0 : Number(m[1])) : undefined }
  const yes = count('for'), no = count('against'), abstained = count('abstained')
  const present = P?.whyNot?.[d.n]?.present
  return {
    ...d,
    plain: { mk: d.plain.mk.replace(/ Гласање: .+$/, ''), en: d.plain.en.replace(/ Vote: .+$/, '') },
    group: GROUP[P?.topic?.[d.n] ?? d.topic],
    votes: yes === undefined ? undefined : { yes, no, abstained, silent: present && present - yes - (no ?? 0) - (abstained ?? 0) },
    result: P?.agendaOnly ? 'unknown' : d.plain.mk.startsWith('Не помина') ? 'no' : 'yes',
  }
}
const ITEMS = C.decisions.map(read)
const ASK = (P?.ask ?? []).map((a) => ({ ...a, item: ITEMS.find((i) => i.n === a.n)! }))

const RESULT: Record<Item['result'], { icon: string; name: T }> = {
  yes: { icon: 'check-circle', name: { mk: 'Усвоено', en: 'Adopted' } },
  no: { icon: 'slash-circle', name: { mk: 'Не е усвоено', en: 'Not adopted' } },
  unknown: { icon: 'question-circle', name: { mk: 'Исходот не е објавен', en: 'Outcome not published' } },
}
function Result({ item }: { item: Item }) {
  const t = useT()
  return <span className={`cr-result cr-result--${item.result}`}><NlIcon name={RESULT[item.result].icon} size="sm" /> {t(RESULT[item.result].name)}</span>
}

/** The count in words, each with its colour. */
function Counts({ votes, className }: { votes: Votes; className?: string }) {
  const { lang } = useLang()
  const mk = lang === 'mk'
  const words = [
    { id: 'yes', n: votes.yes, w: 'за', e: 'for' },
    { id: 'no', n: votes.no, w: 'против', e: 'against' },
    { id: 'abstained', n: votes.abstained, w: 'воздржани', e: 'abstained' },
    { id: 'silent', n: votes.silent, w: 'без запишан глас', e: 'with no vote recorded' },
  ].filter((x) => x.n !== undefined)
  return (
    <ul className={`cr-counts ${className ?? ''}`}>
      {words.map((x) => <li key={x.id}><i className={`cr-key cr-key--${x.id}`} aria-hidden="true" /><strong>{x.n}</strong> {mk ? (x.id === 'abstained' && x.n === 1 ? 'воздржан' : x.w) : x.e}</li>)}
    </ul>
  )
}

/** One dot for each councillor who voted, and an empty one for each who was present with no vote recorded, in the rows of a council chamber. The numbers stand under it in words. */
function Chamber({ votes }: { votes: Votes }) {
  const kinds = [...Array(votes.yes).fill('yes'), ...Array(votes.abstained ?? 0).fill('abstained'), ...Array(votes.no ?? 0).fill('no'), ...Array(votes.silent ?? 0).fill('silent')] as string[]
  const radii = kinds.length > 14 ? [44, 66, 88] : [46, 74]
  const sum = radii.reduce((a, b) => a + b, 0)
  const rows = radii.map((r) => Math.round((kinds.length * r) / sum))
  rows[rows.length - 1] += kinds.length - rows.reduce((a, b) => a + b, 0)
  // seats are filled from left to right across all rows, so that each side of the vote sits together
  const seats = rows.flatMap((n, i) => Array.from({ length: n }, (_, k) => ({ a: n === 1 ? Math.PI / 2 : Math.PI - (Math.PI * k) / (n - 1), r: radii[i] }))).sort((x, y) => y.a - x.a || x.r - y.r)
  return (
    <div className="cr-chamber">
      <svg viewBox="0 0 200 104" aria-hidden="true">
        {seats.map((s, i) => <circle key={i} cx={100 + s.r * Math.cos(s.a)} cy={96 - s.r * Math.sin(s.a)} r="6" className={`cr-seat cr-seat--${kinds[i]}`} />)}
      </svg>
      <Counts votes={votes} />
    </div>
  )
}

/** Not adopted, though more voted for than against: how many votes were needed, what was said, and what the minutes leave out. */
const page = (n: number) => `${SOURCE.href}#page=${n}`
const howCome = (v: Votes): T => v.no ? { mk: 'Како тоа, ако повеќето гласале за?', en: 'How come, if most voted for it?' } : { mk: 'Како тоа, ако никој не гласал против?', en: 'How come, if nobody voted against?' }
function WhyNot({ item }: { item: Item }) {
  const t = useT()
  const w = P?.whyNot?.[item.n], v = item.votes
  if (!w || !v) return null
  const need = Math.floor(w.present / 2) + 1
  return (
    <>
      <p>{t({ mk: `По закон, за предлогот по правило треба да гласаат повеќе од половина од присутните советници. Присутни биле ${w.present}, значи требале најмалку ${need} гласа. `, en: `By law, a proposal normally needs the votes of more than half of the councillors present. ${w.present} were present, so at least ${need} votes were needed. ` })}
        <strong>{t(v.yes < need ? { mk: `Имало ${v.yes}.`, en: `It got ${v.yes}.` } : { mk: `Имало ${v.yes}, а сепак во записникот пишува дека не е усвоен.`, en: `It got ${v.yes}, and still the minutes record it as not adopted.` })}</strong></p>
      {w.still && <p>{t(w.still)}{w.stillAt && <> <a href={w.stillAt.href} target="_blank" rel="noreferrer">{t(w.stillAt.label)}</a></>}</p>}
      {!!v.silent && <p>{t({ mk: `За ${v.silent} присутни советници во записникот нема глас: ни „за“, ни „против“, ни „воздржан“. Не пишува ни зошто.`, en: `For ${v.silent} councillors who were present the minutes have no vote: not for, not against, not abstained. They do not say why.` })}</p>}
      <h4>{t({ mk: 'Што се рече пред гласањето', en: 'What was said before the vote' })}</h4>
      <ul className="cr-said">{w.said.map((s) => <li key={s.t.en}>{t(s.t)} <a href={page(s.page)} target="_blank" rel="noreferrer">{t({ mk: `стр. ${s.page}`, en: `p. ${s.page}` })}</a></li>)}</ul>
      <p className="muted">{t({ mk: 'Извори:', en: 'Sources:' })} <a href={page(w.page)} target="_blank" rel="noreferrer">{t({ mk: `${SOURCE.label.mk}, стр. ${w.page}`, en: `${SOURCE.label.en}, p. ${w.page}` })}</a>{P?.rule && <>; <a href={P.rule.href} target="_blank" rel="noreferrer">{t(P.rule.label)}</a></>}. {t({ mk: 'Кажаното го скративме ние.', en: 'What was said is shortened by us.' })}</p>
    </>
  )
}

/** The vote, or in the same place why there is none. */
function Vote({ item }: { item: Item }) {
  const t = useT()
  if (item.votes) {
    return (
      <>
        <Chamber votes={item.votes} />
        {item.result === 'no' && !P?.whyNot?.[item.n] && item.votes.yes > (item.votes.no ?? 0) && <p className="muted">{t({ mk: 'Повеќе советници гласале „за“ отколку „против“, но во записникот пишува дека предлогот не е усвоен.', en: 'More councillors voted for than against, but the minutes record the proposal as not adopted.' })}</p>}
      </>
    )
  }
  return <p className="cr-novote"><NlIcon name="eye-slash" size="md" /> <span>{t(P?.noVotes ?? { mk: 'Овде не е прикажано како се гласало.', en: 'How the vote went is not shown here.' })}</span></p>
}

function Official({ item }: { item: Item }) {
  const t = useT()
  return (
    <details className="cr-official"><summary>{t({ mk: 'Официјален наслов и извор', en: 'Official title and source' })}</summary>
      <p lang={TOWN.slug === 'saraj' ? 'sq' : 'mk'}>{item.title}</p>
      <a href={SOURCE.href} target="_blank" rel="noreferrer">{t(SOURCE.label)}</a>
    </details>
  )
}

function Row({ item }: { item: Item }) {
  const t = useT()
  const v = item.votes
  return (
    <li className="cr-row">
      <div className="cr-row__head"><Result item={item} />{v && <Counts votes={v} className="cr-short" />}</div>
      <p className="decision">{t(item.plain)}</p>
      {item.you && <p className="you"><strong>{t({ mk: 'Ве засегнува:', en: 'Affects you:' })}</strong> {t(item.you)}</p>}
      {v && P?.whyNot?.[item.n] && <Disclosure title={t(howCome(v))}><div className="cr-why"><WhyNot item={item} /></div></Disclosure>}
      <Official item={item} />
    </li>
  )
}

/** Items one under another; those that say the same about several schools or boards are folded into one row. */
function Rows({ items }: { items: Item[] }) {
  const t = useT()
  const folds = (P?.alike ?? []).map((a) => ({ ...a, list: items.filter((i) => a.ns.includes(i.n)) })).filter((f) => f.list.length === f.ns.length)
  const folded = new Set(folds.flatMap((f) => f.ns))
  return (
    <>
      <ul className="cr-rows">{items.filter((i) => !folded.has(i.n)).map((i) => <Row key={i.n} item={i} />)}</ul>
      {folds.map((f) => <Disclosure key={f.name.en} title={t(f.name)}><ul className="cr-rows">{f.list.map((i) => <Row key={i.n} item={i} />)}</ul></Disclosure>)}
    </>
  )
}

/** Said in every municipality in the same place: what this rests on. */
function Basis() {
  const t = useT()
  return (
    <Notice kind="care">
      <p>{t({ mk: `Извор: ${P?.from.mk ?? SOURCE.label.mk}.`, en: `Source: ${P?.from.en ?? SOURCE.label.en}.` })} {t({ mk: 'Кратките реченици ги напишавме ние. Правно важи само официјалниот текст.', en: 'The short sentences are ours. Only the official text is binding.' })}</p>
      {(C.routineCount || C.hiddenPaymentsCount) ? <p>{t({ mk: `Во истиот гласник има и ${C.routineCount ?? 0} рутински одобренија и ${C.hiddenPaymentsCount ?? 0} решенија за исплата, повеќето на физички лица со полно име. Тие имиња не ги објавуваме.`, en: `The same gazette also has ${C.routineCount ?? 0} routine approvals and ${C.hiddenPaymentsCount ?? 0} payment decisions, most to private individuals named in full. Those names are not republished.` })}</p> : null}
    </Notice>
  )
}
function AskForVotes() {
  const t = useT()
  if (!P?.noVotes) return null
  return (
    <section className="cr-ask">
      <h2>{t(P?.agendaOnly ? { mk: 'Прашајте што одлучи Советот', en: 'Ask what the council decided' } : { mk: 'Прашајте како гласаа советниците', en: 'Ask how the councillors voted' })}</h2>
      <p>{t(P.noVotes)} {t({ mk: 'Записникот можете да го побарате со писмо.', en: 'You can ask for the minutes with a letter.' })}</p>
      <a className="sm-btn sm-btn--blue" href="#/prashaj">{t({ mk: 'Напишете барање', en: 'Write a request' })} <NlIcon name="arrow-right" size="md" /></a>
    </section>
  )
}

type Mine = 'yes' | 'no' | 'abstained'
const MINE = { yes: { mk: 'За', en: 'For' }, no: { mk: 'Против', en: 'Against' }, abstained: { mk: 'Воздржано', en: 'Abstain' } }

function YouVote() {
  const t = useT()
  const [mine, setMine] = useState<Mine[]>([])
  const [at, setAt] = useState(0)
  const top = useStepTop<HTMLDivElement>(at)
  const total = ASK.length
  if (at === total) {
    const counted = ASK.map((a, i) => ({ r: a.item.result, m: mine[i] })).filter((x) => x.r !== 'unknown' && x.m !== 'abstained')
    const same = counted.filter((x) => x.r === x.m).length
    return (
      <div className="flow" ref={top}>
        <div className="card2 flow__card">
          <h2 tabIndex={-1}>{P?.agendaOnly ? t({ mk: 'Вие гласавте. Исходот од Советот не е објавен.', en: 'You have voted. The council’s outcome is not published.' }) : counted.length ? t({ mk: `Исто како Советот: ${same} од ${counted.length}`, en: `The same as the council: ${same} of ${counted.length}` }) : t({ mk: 'Се воздржавте на сите точки', en: 'You abstained on every item' })}</h2>
          <ul className="cr-score">
            {ASK.map((a, i) => <li key={a.n}><p>{t(a.q)}</p><p><span>{t({ mk: 'Вие:', en: 'You:' })} <i className={`cr-key cr-key--${mine[i]}`} aria-hidden="true" /><strong>{t(MINE[mine[i]])}</strong></span> <Result item={a.item} /></p></li>)}
          </ul>
          <div className="btnrow">
            <a className="sm-btn sm-btn--blue" href={screen('sovet', 'odluki')}>{t({ mk: `Видете ги сите ${ITEMS.length} точки по тема`, en: `See all ${ITEMS.length} items by topic` })}</a>
            <button type="button" className="sm-textbtn" onClick={() => { setMine([]); setAt(0) }}>{t({ mk: 'Од почеток', en: 'Start again' })}</button>
          </div>
        </div>
        <AskForVotes />
        <Basis />
      </div>
    )
  }
  const { q, item } = ASK[at]
  const my = mine[at]
  return (
    <div className="flow" ref={top}>
      <ol className="progress cr-progress" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }} aria-label={t({ mk: 'Прашања', en: 'Questions' })}>
        {ASK.map((a, i) => <li key={a.n} aria-current={i === at ? 'step' : undefined} className={i <= at ? 'done' : ''}><span>{i + 1}</span></li>)}
      </ol>
      <div className="card2 flow__card">
        <p className="tag">{t(GROUPS.find((g) => g.id === item.group)!.name)}</p>
        <h2 tabIndex={-1} className="cr-q">{t(q)}</h2>
        <div className="cr-vote" role="group" aria-label={t({ mk: 'Вашиот глас', en: 'Your vote' })}>
          {(['yes', 'no', 'abstained'] as Mine[]).map((m) => <button key={m} type="button" className={`cr-vote--${m}`} aria-pressed={my === m} disabled={!!my && my !== m} onClick={() => { if (!my) setMine([...mine, m]) }}>{t(MINE[m])}</button>)}
        </div>
        <div aria-live="polite" className="cr-reveal">
          {my && (
            <>
              <h3>{t(P?.agendaOnly ? { mk: 'Што одлучи Советот?', en: 'What did the council decide?' } : { mk: 'Советот одлучи:', en: 'The council decided:' })} <Result item={item} /></h3>
              {!P?.agendaOnly && <p>{t(item.plain)}</p>}
              <Vote item={item} />
              {item.votes && P?.whyNot?.[item.n] && <section className="cr-why cr-why--box"><h3>{t(howCome(item.votes))}</h3><WhyNot item={item} /></section>}
              {item.you && <p className="you"><strong>{t({ mk: 'Ве засегнува:', en: 'Affects you:' })}</strong> {t(item.you)}</p>}
              <Official item={item} />
            </>
          )}
        </div>
        {my && <button type="button" className="sm-btn sm-btn--blue" onClick={() => setAt(at + 1)}>{t(at + 1 === total ? { mk: 'Видете го резултатот', en: 'See your result' } : { mk: 'Следно прашање', en: 'Next question' })} <NlIcon name="arrow-right" size="md" /></button>}
      </div>
      <p className="muted">{t({ mk: 'Вашиот глас не се испраќа и не се зачувува.', en: 'Your vote is not sent or saved.' })}</p>
    </div>
  )
}

/** Every item: choose a topic or search. With nothing chosen, all of them. */
function ByTopic() {
  const t = useT()
  const [q, setQ] = useState('')
  const [group, setGroup] = useState<Group>()
  const needle = q.trim().toLowerCase()
  const passed = ITEMS.filter((i) => i.result === 'yes').length
  const refused = ITEMS.filter((i) => i.result === 'no').length
  const withVotes = ITEMS.filter((i) => i.votes).length
  const list = ITEMS.filter((d) => (!group || d.group === group) && (!needle || [d.title, d.plain.mk, d.plain.en, d.you?.mk ?? '', d.you?.en ?? ''].some((s) => s.toLowerCase().includes(needle))))
  return (
    <>
      <Figures items={[
        { n: ITEMS.length, label: t(P?.agendaOnly ? { mk: 'предлози на дневниот ред', en: 'proposals on the agenda' } : { mk: 'точки', en: 'items' }) },
        P?.agendaOnly ? { n: '?', label: t({ mk: 'усвоени: исходот не е објавен', en: 'adopted: the outcome is not published' }) } : { n: passed, label: t(refused ? { mk: `усвоени, а ${refused} не се усвоени`, en: `adopted, and ${refused} not adopted` } : { mk: 'усвоени', en: 'adopted' }) },
        { n: t({ mk: `${withVotes} од ${ITEMS.length}`, en: `${withVotes} of ${ITEMS.length}` }), label: t({ mk: 'точки за кои овде се гледа како се гласало', en: 'items where you can see here how the vote went' }) },
      ]} />
      <Calc id="tema-h" title={{ mk: 'Што ве интересира?', en: 'What matters to you?' }} aside={group || q ? <button type="button" className="sm-textbtn" onClick={() => { setGroup(undefined); setQ('') }}>{t({ mk: 'Прикажете сè', en: 'Show everything' })}</button> : undefined}>
        <div className="cr-tiles" role="group" aria-labelledby="tema-h">
          {GROUPS.map((g) => {
            const n = ITEMS.filter((i) => i.group === g.id).length
            return (
              <button key={g.id} type="button" className="cr-tile" aria-pressed={group === g.id} onClick={() => setGroup(group === g.id ? undefined : g.id)}>
                <NlIcon name={g.icon} size="lg" /><strong>{t(g.name)}</strong><span>{t({ mk: n === 1 ? '1 точка' : `${n} точки`, en: n === 1 ? '1 item' : `${n} items` })}</span>
              </button>
            )
          })}
        </div>
        <Search label={t({ mk: 'Или пребарајте (на пр. градинка, улица, буџет)', en: 'Or search (e.g. kindergarten, street, budget)' })} value={q} onChange={setQ} />
        <p className="muted" aria-live="polite">{list.length ? t({ mk: `Прикажани се ${list.length} од ${ITEMS.length} точки`, en: `Showing ${list.length} of ${ITEMS.length} items` }) : t(needle ? { mk: 'Нема точка што одговара на пребарувањето.', en: 'No item matches the search.' } : { mk: 'Овојпат немаше точка за оваа тема.', en: 'There was no item on this topic this time.' })}</p>
        <Rows items={list} />
      </Calc>
      <AskForVotes />
      <Basis />
    </>
  )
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
  ...(ASK.length ? [{ id: 'glasajte', icon: 'check-circle', label: { mk: 'Гласајте', en: 'Vote' }, title: { mk: 'Како би гласале вие?', en: 'How would you vote?' }, lead: P?.agendaOnly ? { mk: `${ASK.length} вистински предлози од дневниот ред. Гласајте, а исходот од Советот не е објавен.`, en: `${ASK.length} real proposals from the agenda. Vote; the council’s own outcome is not published.` } : { mk: `${ASK.length} вистински прашања што беа пред Советот. Гласајте, па видете што одлучија советниците.`, en: `${ASK.length} real questions that were before the council. Vote, then see what the councillors decided.` }, Page: YouVote }] : []),
  { id: 'odluki', icon: 'search', label: { mk: 'По тема', en: 'By topic' }, title: P?.agendaOnly ? { mk: 'Што беше пред Советот?', en: 'What was put to the council?' } : { mk: 'Што одлучи Советот за вас?', en: 'What did the council decide for you?' }, lead: P?.agendaOnly ? { mk: 'Изберете што ве интересира и видете што беше предложено. Што е одлучено, не е објавено.', en: 'Choose what matters to you and see what was proposed. What was decided is not published.' } : { mk: 'Изберете што ве интересира и видете што е одлучено и како се гласало.', en: 'Choose what matters to you and see what was decided and how the vote went.' }, Page: ByTopic },
  ...(L ? [{ id: 'sednica', icon: 'bank-fill', label: { mk: 'Последна седница', en: 'Latest session' }, title: { mk: 'Што одлучи Советот', en: 'What the council decided' }, lead: byBody({ mk: 'Точките се земени само од веста што општината ја објавила по седницата.', en: 'The points are taken only from the municipality’s news post published after the session.' }, { mk: 'Точките се земени само од веста на градот, објавена по седницата.', en: 'The points are taken only from the City’s news post published after the session.' }), Page: Latest }] : []),
  { id: 'sostojba', icon: 'dash-circle', label: { mk: 'Што недостасува', en: 'What is missing' }, title: { mk: 'Што има, а што недостасува', en: 'What exists and what is missing' }, Page: Status },
]

const compare = ASK.length > 0
const about: T = P?.agendaOnly
  ? { mk: 'Предлозите за Советот се напишани на правен јазик. Овде се прераскажани со кратки реченици и подредени по тема, со линк до изворот, за полесно да видите што ве засегнува.', en: 'Proposals to the council are written in legal language. Here they are retold in short sentences and arranged by topic, with a link to the source, so it is easier to see what affects you.' }
  : {
      mk: `Одлуките на Советот се напишани на правен јазик. Овде се прераскажани со кратки реченици и подредени по тема, со линк до изворот, за полесно да видите што ве засегнува.${compare ? ' Можете и да гласате, па да го споредите вашиот глас со одлуката на Советот.' : ''}`,
      en: `Council decisions are written in legal language. Here they are retold in short sentences and arranged by topic, with a link to the source, so it is easier to see what affects you.${compare ? ' You can also vote, and compare your vote with the council’s decision.' : ''}`,
    }

export const council: AppDef = { about, source: SOURCE, views }
