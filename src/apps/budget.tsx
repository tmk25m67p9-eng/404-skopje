import { Notice } from '../components/Notice'
import { useState } from 'react'
import { millions, mkd, numLocale, useLang, useT, type T } from '../i18n'
import { TOWN } from '../town'
import { Button } from '../ui/button'
import { NlIcon } from '../ui/nl'
import { Calc, Disclosure, StepTitle } from '../smart/tool'
import { Bar, Chips, Figures, Search, useStored, type AppDef } from './parts'
import { byBody } from '../town/words'
import { useStepTop } from '../useStepTop'

const B = TOWN.budget!
const AREAS = [...B.areas].sort((a, b) => b.total - a.total)
const INCOME = B.income
const INCOME_TOTAL = INCOME.reduce((a, b) => a + b.total, 0)
const INCOME_MOST = Math.max(...INCOME.map((i) => i.total)) // the sources are not in order of size
const LINES = AREAS.flatMap((a) => (a.items?.length ? a.items : [{ code: a.code, total: a.total, name: a.name }]).map((i) => ({ ...i, area: a })))

const pct = (share: number, lang: 'mk' | 'en') => share.toLocaleString(numLocale(lang), { maximumFractionDigits: share < 0.1 ? 2 : share < 1 ? 1 : 0 })
const den = (lang: 'mk' | 'en') => (lang === 'mk' ? 'ден.' : 'den.')

function Overview() {
  const t = useT()
  const { lang } = useLang()
  const [mode, setMode] = useState<'100' | 'den'>('100')
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const list = AREAS.filter((a) => !needle || [a.name[lang], a.plain[lang], ...(a.items ?? []).map((i) => i.name[lang])].join(' ').toLowerCase().includes(needle))
  const top = AREAS[0]
  return (
    <>
      <Figures items={[
        { n: millions(B.total, lang), label: t(B.proposed ? { mk: `предложени за ${B.year}`, en: `proposed for ${B.year}` } : { mk: `вкупно за ${B.year}`, en: `in total for ${B.year}` }) },
        { n: `${pct((top.total / B.total) * 100, lang)}%`, label: `${t({ mk: 'најмногу оди за', en: 'the largest share goes to' })}: ${t(top.name).toLowerCase()}` },
        ...(INCOME[0] ? [{ n: `${Math.round((INCOME[0].total / INCOME_TOTAL) * 100)}%`, label: `${t({ mk: 'од приходите', en: 'of income' })}: ${t(INCOME[0].name).toLowerCase()}` }] : []),
      ]} />
      <Calc id="oblasti-h" title={{ mk: 'Каде одат парите', en: 'Where the money goes' }}>
      <div className="toolbar">
        <Search label={t({ mk: 'Пребарајте (на пр. улици, градинка, вода)', en: 'Search (e.g. streets, kindergarten, water)' })} value={q} onChange={setQ} />
        <Chips label={t({ mk: 'Прикажете', en: 'Show' })} value={mode} onChange={setMode} options={[{ v: '100', l: t({ mk: 'Од секои 100 денари', en: 'Out of every 100 denars' }) }, { v: 'den', l: t({ mk: 'Вкупни суми', en: 'Total amounts' }) }]} />
      </div>
      <p className="muted" aria-live="polite">{t({ mk: `${list.length} области. Отворете ред за да видите што има во него.`, en: `${list.length} areas. Open a row to see what is in it.` })}</p>
      <ul className="rows">
        {list.map((a) => (
          <li key={a.code}>
            <details>
              <summary title={`${t(a.name)}: ${mkd(a.total, lang)} ${den(lang)}`}>
                <Bar name={t(a.name)} value={mode === '100' ? `${pct((a.total / B.total) * 100, lang)} ${den(lang)}` : millions(a.total, lang)} share={a.total / AREAS[0].total} />
              </summary>
              <div className="rows__more">
                <p>{t(a.plain)}</p>
                {a.items && <ul className="amounts">{a.items.map((i) => <li key={i.code}><span>{t(i.name)}</span><span>{millions(i.total, lang)}</span></li>)}</ul>}
              </div>
            </details>
          </li>
        ))}
      </ul>
      </Calc>
    </>
  )
}

function Mine() {
  const t = useT()
  const { lang } = useLang()
  const [amount, setAmount] = useState('1000')
  const n = Math.max(0, Math.min(10_000_000, Number(amount.replace(/\D/g, '')) || 0))
  return (
    <>
      <Calc id="iznos-h" title={{ mk: 'Пресметајте', en: 'Work it out' }} aside={<button type="button" className="sm-textbtn" onClick={() => setAmount('1000')}>{t({ mk: 'Од почеток', en: 'Start again' })}</button>}>
        <div className="sm-split sm-split--calc">
          <div className="sm-form">
            <div className="sm-field">
              <label htmlFor="iznos"><StepTitle n={1}>{t({ mk: 'Внесете износ', en: 'Enter an amount' })}</StepTitle></label>
              <span className="sm-money">
                <input
                  id="iznos"
                  className="utrecht-textbox utrecht-textbox--html-input"
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <span aria-hidden="true">{den(lang)}</span>
              </span>
            </div>
            <Chips label={t({ mk: 'Брз избор', en: 'Quick choice' })} value={amount} onChange={setAmount} options={['500', '1000', '5000', '20000'].map((v) => ({ v, l: `${mkd(Number(v), lang)} ${den(lang)}` }))} />
            <div className="sm-total" aria-live="polite">
              <span>{t({ mk: 'Најголем дел', en: 'The largest part' })}</span>
              <strong>{Math.round((AREAS[0].total / B.total) * n).toLocaleString(numLocale(lang))} {den(lang)}</strong>
              <span>{t(AREAS[0].name)}</span>
            </div>
          </div>
          <div className="sm-result sm-result--flow">
            <h3 aria-live="polite"><StepTitle n={2}>{t({ mk: `Од ${mkd(n, 'mk')} денари:`, en: `Out of ${mkd(n, 'en')} denars:` })}</StepTitle></h3>
            <ul className="rows rows--plain">
              {
                AREAS.map((a) => (
                  <li key={a.code}>
                    <Bar
                      name={t(a.name)}
                      value={`${Math.round((a.total / B.total) * n).toLocaleString(numLocale(lang))} ${den(lang)}`}
                      share={a.total / AREAS[0].total}
                    />
                  </li>
                ))
              }
            </ul>
          </div>
        </div>
      </Calc>
      <Disclosure title={t({ mk: 'Што значи оваа пресметка', en: 'What this calculation means' })} open>
        <p>{t({ mk: 'Ова не е пресметка на вашиот данок. Покажува како би се поделил некој износ ако се дели исто како целиот буџет.', en: 'This is not a calculation of your tax. It shows how an amount would be split if split the same way as the whole budget.' })}</p>
      </Disclosure>
    </>
  )
}

function Projects() {
  const t = useT()
  const { lang } = useLang()
  const [q, setQ] = useState('')
  const [area, setArea] = useState('all')
  const [order, setOrder] = useState<'sum' | 'name'>('sum')
  const [all, setAll] = useState(false)
  const needle = q.trim().toLowerCase()
  const found = LINES.filter((l) => (area === 'all' || l.area.code === area) && (!needle || `${l.name[lang]} ${l.area.name[lang]}`.toLowerCase().includes(needle)))
    .sort((a, b) => (order === 'sum' ? b.total - a.total : a.name[lang].localeCompare(b.name[lang], lang)))
  const shown = all ? found : found.slice(0, 20)
  return (
    <>
      <Calc id="stavki-h" title={{ mk: 'Најдете ставка', en: 'Find a line' }}>
      <div className="toolbar">
        <Search label={t({ mk: 'Пребарајте проект или улица', en: 'Search for a project or street' })} value={q} onChange={setQ} />
        <label className="field">{t({ mk: 'Област', en: 'Area' })}
          <select className="utrecht-select utrecht-select--html-select" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">{t({ mk: 'Сите области', en: 'All areas' })}</option>
            {AREAS.map((a) => <option key={a.code} value={a.code}>{t(a.name)}</option>)}
          </select>
        </label>
        <Chips label={t({ mk: 'Редослед', en: 'Order' })} value={order} onChange={setOrder} options={[{ v: 'sum', l: t({ mk: 'Најголеми', en: 'Largest' }) }, { v: 'name', l: t({ mk: 'По име', en: 'By name' }) }]} />
      </div>
      </Calc>
      <p className="muted" aria-live="polite">{t({ mk: `${found.length} ставки, вкупно ${millions(found.reduce((a, b) => a + b.total, 0), 'mk')}`, en: `${found.length} lines, ${millions(found.reduce((a, b) => a + b.total, 0), 'en')} in total` })}</p>
      <ul className="cards2">
        {shown.map((l) => (
          <li key={`${l.area.code}-${l.code}`} className="card2">
            <p className="tag">{t(l.area.name)}{B.namedProjects.includes(l.code) ? ` · ${t({ mk: 'поединечен проект', en: 'single project' })}` : ''}</p>
            <h2>{t(l.name)}</h2>
            <p className="money">{millions(l.total, lang)}</p>
          </li>
        ))}
      </ul>
      {found.length > shown.length && <Button variant="secondary" onClick={() => setAll(true)}>{t({ mk: `Прикажете ги сите ${found.length}`, en: `Show all ${found.length}` })}</Button>}
    </>
  )
}

function Income() {
  const t = useT()
  const { lang } = useLang()
  return (
    <>
      <Figures items={[{ n: millions(INCOME_TOTAL, lang), label: t({ mk: 'планирани приходи', en: 'planned income' }) }, { n: millions(B.total, lang), label: t({ mk: 'планирани расходи', en: 'planned spending' }) }]} />
      <Calc id="prihodi-h" title={{ mk: 'Приходи по извор', en: 'Income by source' }}>
      <ul className="rows rows--plain">
        {
          INCOME.map((i) => (
            <li key={i.name.en}>
              <Bar
                tone="alt"
                name={t(i.name)}
                value={`${millions(i.total, lang)} · ${Math.round((i.total / INCOME_TOTAL) * 100)}%`}
                share={i.total / INCOME_MOST}
              />
            </li>
          ))
        }
      </ul>
      </Calc>
      {INCOME_TOTAL < B.total && <Notice kind="note"><p>{t({ mk: 'Разликата меѓу приходите и расходите се покрива со средствата од делот „финансирање“ во буџетот.', en: 'The gap between income and spending is covered in the budget’s “financing” section.' })}</p></Notice>}
    </>
  )
}

const DEFAULT_PROPOSALS: { id: string; name: T; cost: number }[] = [
  { id: 'shade', name: { mk: 'Сенка и клупи на автобуските постојки', en: 'Shade and benches at bus stops' }, cost: 1_500_000 },
  { id: 'play', name: { mk: 'Пристапно детско игралиште', en: 'An accessible playground' }, cost: 3_000_000 },
  { id: 'trees', name: { mk: '500 нови дрвја по улиците', en: '500 new street trees' }, cost: 2_000_000 },
  { id: 'lights', name: { mk: 'Улично осветлување на темните улици', en: 'Lights on the darkest streets' }, cost: 2_500_000 },
]
const PROPOSALS = B.proposals ?? DEFAULT_PROPOSALS
const FUND = 10_000_000

function Vote() {
  const t = useT()
  const { lang } = useLang()
  const [picked, setPicked] = useState<string[]>([])
  const [votes, setVotes] = useStored<Record<string, number>>('votes', {})
  const [done, setDone] = useState(false)
  const top = useStepTop<HTMLDivElement>(done)
  const spent = PROPOSALS.filter((p) => picked.includes(p.id)).reduce((a, p) => a + p.cost, 0)
  const max = Math.max(1, ...Object.values(votes))
  if (done) {
    return (
      <div ref={top}>
        <h2>{t({ mk: 'Вашиот глас е запишан на овој уред', en: 'Your vote is saved on this device' })}</h2>
        <ul className="rows rows--plain">
          {[...PROPOSALS].sort((a, b) => (votes[b.id] || 0) - (votes[a.id] || 0)).map((p) => <li key={p.id}><Bar name={t(p.name)} value={votes[p.id] || 0} share={(votes[p.id] || 0) / max} /></li>)}
        </ul>
        <Button variant="secondary" onClick={() => { setDone(false); setPicked([]) }}>{t({ mk: 'Гласајте повторно', en: 'Vote again' })}</Button>
      </div>
    )
  }
  return (
    <div ref={top}>
      <Calc id="glas-h" title={{ mk: 'Распределете го фондот', en: 'Share out the fund' }} aside={picked.length ? <button type="button" className="sm-textbtn" onClick={() => setPicked([])}>{t({ mk: 'Од почеток', en: 'Start again' })}</button> : undefined}>
        <div className="sm-split sm-split--calc sm-split--side">
          <div className="sm-form">
            <h3 className="sm-h3"><StepTitle n={1}>{t({ mk: 'Изберете проекти', en: 'Choose projects' })}</StepTitle></h3>
            <ul className="cards2 cards2--wide">
              {PROPOSALS.map((p) => {
                const on = picked.includes(p.id)
                const over = !on && spent + p.cost > FUND
                return (
                  <li key={p.id}>
                    <button type="button" className="pick" aria-pressed={on} disabled={over} onClick={() => setPicked(on ? picked.filter((x) => x !== p.id) : [...picked, p.id])}>
                      <span className="pick__box" aria-hidden="true">{on ? <NlIcon name="check" size="md" /> : null}</span>
                      <span className="pick__name">{t(p.name)}</span>
                      <span className="money">{millions(p.cost, lang)}</span>
                      {over && <small>{t({ mk: 'Нема доволно во фондот', en: 'Does not fit the fund' })}</small>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="sm-result">
            <h3><StepTitle n={2}>{t({ mk: 'Гласајте', en: 'Vote' })}</StepTitle></h3>
            <div className="sm-total" aria-live="polite">
              <span>{t({ mk: 'Преостанува', en: 'Left in the fund' })}</span>
              <strong>{millions(FUND - spent, lang)}</strong>
            </div>
            <Bar name={t({ mk: 'Искористено од фондот', en: 'Used from the fund' })} value={`${millions(spent, lang)} / ${millions(FUND, lang)}`} share={spent / FUND} />
            <button type="button" className="sm-btn sm-btn--blue sm-btn--wide" disabled={!picked.length} onClick={() => { const next = { ...votes }; picked.forEach((id) => { next[id] = (next[id] || 0) + 1 }); setVotes(next); setDone(true) }}>{t({ mk: `Гласајте за ${picked.length}`, en: `Vote for ${picked.length}` })}</button>
          </div>
        </div>
      </Calc>
      <Notice kind="care"><p>{t(byBody({ mk: 'Проектите и цените се само примери, а не вистински предлози на општината.', en: 'The projects and prices are examples, not real municipal proposals.' }, { mk: 'Проектите и цените се примери, не вистински предлози на градот.', en: 'The projects and prices are examples, not real City proposals.' }))}</p></Notice>
    </div>
  )
}

function Sources() {
  const t = useT()
  return (
    <div className="prose2">
      <h2>{t({ mk: 'Од каде се бројките', en: 'Where the figures come from' })}</h2>
      <p>{t(B.sourceNote ?? byBody({ mk: 'Бројките се препишани од буџетот што го објави општината.', en: 'The figures are transcribed from the budget the municipality published.' }, { mk: 'Бројките се препишани од буџетот што го објави градот.', en: 'The figures are transcribed from the budget the City published.' }))}</p>
      <ul>
        <li><a href={B.pdf} target="_blank" rel="noreferrer">{t({ mk: 'Официјалниот PDF', en: 'The official PDF' })}</a></li>
        {TOWN.documents?.some((d) => d.slug === `budzet-${B.year}`) && <li><a href={`#/dokumenti/izdanija?d=budzet-${B.year}`}>{t({ mk: 'Читливата верзија', en: 'The readable edition' })}</a></li>}
      </ul>
      {B.amendment && <Notice kind="care"><p>{t(B.amendment)} {B.amendmentFinding && <a href={`#/naodi?id=${B.amendmentFinding}`}>{t({ mk: 'Видете го наодот', en: 'See the finding' })}</a>}</p></Notice>}
    </div>
  )
}

export const budget: AppDef = {
  about: B.proposed
    ? { mk: 'Официјалниот предлог-буџет е составен од табели со шифри и износи. Овде истите бројки се подредени по области и објаснети со обични зборови, за да видите за што се предложени парите и без сметководствено знаење.', en: 'The official budget proposal is made of tables of codes and amounts. Here the same figures are arranged by area and explained in plain words, so you can see what the money is proposed for without knowing accounting.' }
    : { mk: 'Официјалниот буџет е составен од табели со шифри и износи. Овде истите бројки се подредени по области и објаснети со обични зборови, за да видите на што одат парите и без сметководствено знаење.', en: 'The official budget is made of tables of codes and amounts. Here the same figures are arranged by area and explained in plain words, so you can see where the money goes without knowing accounting.' },
  source: { label: B.proposed ? { mk: `Предлог-буџет за ${B.year}`, en: `Proposed budget for ${B.year}` } : { mk: `Буџет за ${B.year}`, en: `Budget for ${B.year}` }, href: B.pdf },
  views: [
    { id: 'pregled', icon: 'coins-hand', label: { mk: 'Преглед', en: 'Overview' }, title: B.proposed ? { mk: `Предлог-буџетот за ${B.year}`, en: `The proposed ${B.year} budget` } : { mk: `Буџетот за ${B.year}`, en: `The ${B.year} budget` }, lead: B.proposed ? { mk: 'Колку пари се предложени и за што. Ова не е усвоениот буџет.', en: 'How much money is proposed, and for what. This is not the adopted budget.' } : { mk: 'Колку пари има и на што се трошат.', en: 'How much money there is, and what it is spent on.' }, Page: Overview },
    { id: 'iznos', icon: 'person', label: { mk: 'Вашиот износ', en: 'Your amount' }, title: { mk: 'Каде би отишол вашиот износ', en: 'Where your amount would go' }, Page: Mine },
    { id: 'proekti', icon: 'search', label: { mk: 'Проекти', en: 'Projects' }, title: { mk: 'Сите ставки и проекти', en: 'Every line and project' }, Page: Projects },
    { id: 'prihodi', icon: 'trend-up', label: { mk: 'Приходи', en: 'Income' }, title: { mk: 'Од каде доаѓаат парите', en: 'Where the money comes from' }, Page: Income },
    { id: 'glasaj', icon: 'check-circle', label: { mk: 'Гласајте', en: 'Vote' }, title: { mk: 'Вие одлучувате за 10 милиони денари', en: 'You decide on 10 million denars' }, lead: { mk: 'Во многу европски градови жителите сами гласаат за дел од буџетот.', en: 'In many European towns residents vote on part of the budget themselves.' }, Page: Vote },
    { id: 'izvori', icon: 'file-text', label: { mk: 'Извори', en: 'Sources' }, title: { mk: 'Извори и белешки', en: 'Sources and notes' }, Page: Sources },
  ],
}
