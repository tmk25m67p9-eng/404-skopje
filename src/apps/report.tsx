import { Notice } from '../components/Notice'
import { useState } from 'react'
import { numLocale, useLang, useT, type T } from '../i18n'
import { TOWN } from '../town'
import { NlIcon } from '../ui/nl'
import { Chips, Figures, type AppDef, type View } from './parts'

const GRADES = TOWN.reportCard?.grades ?? []
const FACTS = TOWN.today.izvestaj ?? []
const SITES = [...new Set(GRADES.map((g) => g.site))]

type Page = { version: 'today'; kind: string; phone?: { scrollsSideways: boolean; menu?: string; tapTargets: number; smallTapTargets: number }; load?: { mainVisibleMs: number; bytes: number } }
type Measured = {
  proxies?: {
    measured: string
    pages: Page[]
    consistency: Record<'today', { navigationLayouts: number; sitesWithoutSearchBox: number; phoneNumberFormats: number; sitesRead: number }>
  }
}
// the town's own measurements, if they have been made (npm run check <town>)
const M = (TOWN.usability as Measured | undefined)?.proxies

function Results() {
  const t = useT()
  const [where, setWhere] = useState('all')
  const list = GRADES.filter((g) => where === 'all' || g.site === where)
  return (
    <>
      <Figures items={[
        { n: GRADES.filter((g) => g.grade === 'fail').length, label: t({ mk: 'работи што не функционираат', en: 'things that fail' }) },
        { n: GRADES.filter((g) => g.grade !== 'fail').length, label: t({ mk: 'работи за поправка', en: 'things to fix' }) },
        { n: SITES.length, label: t({ mk: 'страници со примери', en: 'sites with examples' }) },
      ]} />
      <Chips label={t({ mk: 'Страница', en: 'Site' })} value={where} onChange={setWhere} options={[{ v: 'all', l: t({ mk: 'Сите', en: 'All' }) }, ...SITES.map((s) => ({ v: s, l: s }))]} />
      <ul className="cards2">
        {list.map((g, i) => (
          <li key={i} className={`card2 grade2 grade2--${g.grade}`}>
            <p className="tag"><NlIcon name={g.grade === 'fail' ? 'slash-circle' : 'dash-circle'} size="sm" /> {g.grade === 'fail' ? t({ mk: 'Не работи', en: 'Fails' }) : t({ mk: 'За поправка', en: 'To fix' })}</p>
            <h2>{t(g.what)}</h2>
            <a href={g.href} target="_blank" rel="noreferrer">{g.site}</a>
          </li>
        ))}
      </ul>
    </>
  )
}

const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s.length ? (s[Math.floor((s.length - 1) / 2)] + s[Math.ceil((s.length - 1) / 2)]) / 2 : 0 }

function Numbers() {
  const t = useT()
  const { lang } = useLang()
  const num = (n: number, digits = 1) => n.toLocaleString(numLocale(lang), { maximumFractionDigits: digits })
  const rows: { what: T; today: string }[] = []
  if (M) {
    const phone = M.pages.filter((p) => p.version === 'today' && p.phone)
    const home = M.pages.filter((p) => p.version === 'today' && p.kind === 'home')
    const c = M.consistency.today
    rows.push(
      { what: { mk: 'Страници што се лизгаат настрана на телефон', en: 'Pages that scroll sideways on a phone' }, today: `${phone.filter((p) => p.phone!.scrollsSideways).length} / ${phone.length}` },
      { what: { mk: 'Премали копчиња и линкови на насловните страници', en: 'Too-small buttons and links on home pages' }, today: `${home.reduce((a, p) => a + (p.phone?.smallTapTargets ?? 0), 0)} / ${home.reduce((a, p) => a + (p.phone?.tapTargets ?? 0), 0)}` },
      { what: { mk: 'Главната содржина се појавува (бавна врска, средна страница)', en: 'Main content appears (slow connection, middle page)' }, today: `${num(median(home.filter((p) => p.load).map((p) => p.load!.mainVisibleMs)) / 1000)} s` },
      { what: { mk: 'Колку се презема (средна насловна страница)', en: 'Download size (middle home page)' }, today: `${num(median(home.filter((p) => p.load).map((p) => p.load!.bytes)) / 1_000_000)} MB` },
      { what: { mk: 'Различни менија меѓу страниците', en: 'Different menus across the sites' }, today: String(c.navigationLayouts) },
      { what: { mk: 'Страници без пребарување на насловната', en: 'Sites with no search box on the home page' }, today: String(c.sitesWithoutSearchBox) },
      { what: { mk: 'Начини на пишување телефонски броеви', en: 'Ways of writing phone numbers' }, today: String(c.phoneNumberFormats) },
    )
  }
  return (
    <>
      <ul className="cards2">
        {FACTS.map((f, i) => (
          <li key={i} className="card2">
            <p className="money">{typeof f.big === 'object' && f.big !== null && 'mk' in f.big ? t(f.big as T) : String(f.big)}</p>
            <p>{t(f.label)}</p>
            {f.source && <p className="muted">{f.href ? <a href={f.href} target="_blank" rel="noreferrer">{t(f.source)}</a> : t(f.source)}</p>}
          </li>
        ))}
      </ul>
      {rows.length > 0 && (
        <>
          <h2>{t({ mk: 'Денешните страници, измерени', en: 'Today’s sites, measured' })}</h2>
          <div className="tablewrap" tabIndex={0}>
            <table className="compare">
              <thead><tr><th scope="col">{t({ mk: 'Мерка', en: 'Measure' })}</th><th scope="col">{t({ mk: 'Денес', en: 'Today' })}</th></tr></thead>
              <tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{t(r.what)}</th><td>{r.today}</td></tr>)}</tbody>
            </table>
          </div>
          <Notice kind="note"><p>{t({ mk: 'Ова се автоматски мерења, а не испитувања со луѓе.', en: 'Automatic measurements, not tests with people.' })}</p></Notice>
        </>
      )}
    </>
  )
}

function Reader() {
  const t = useT()
  const [fixed, setFixed] = useState<'today' | 'fixed'>('today')
  const lines: T[] = fixed === 'fixed'
    ? [{ mk: 'Слика: Деца садат дрвја во градскиот парк', en: 'Image: Children planting trees in the town park' }, { mk: 'Наслов, ниво 2: 200 нови дрвја во паркот', en: 'Heading, level 2: 200 new trees in the park' }, { mk: 'Линк: Прочитајте за садењето дрвја', en: 'Link: Read about the tree planting' }]
    : [{ mk: 'Слика', en: 'Image' }, { mk: 'Слика', en: 'Image' }, { mk: 'Линк: Прочитај повеќе', en: 'Link: Read more' }, { mk: 'Слика', en: 'Image' }]
  return (
    <>
      <Chips label={t({ mk: 'Верзија', en: 'Version' })} value={fixed} onChange={setFixed} options={[{ v: 'today', l: t({ mk: 'Денес', en: 'Today' }) }, { v: 'fixed', l: t({ mk: 'Со описи', en: 'With descriptions' }) }]} />
      <ol className="speech" aria-live="polite">{lines.map((l, i) => <li key={`${fixed}-${i}`}>{t(l)}</li>)}</ol>
      <Notice kind="care"><p>{t({ mk: 'Пример за една вест. За вистинска проба ставете слушалки и користете бесплатен читач на екран (NVDA).', en: 'An example for one news item. For a real demonstration: headphones and a free screen reader (NVDA).' })}</p></Notice>
    </>
  )
}

const views: View[] = [
  { id: 'rezultati', icon: 'slash-circle', label: { mk: 'Резултати', en: 'Results' }, title: { mk: 'Што не работи на официјалните страници', en: 'What does not work on the official sites' }, lead: { mk: 'Кај секој пример има линк, за да проверите сами.', en: 'Every example has a link, so you can check it yourself.' }, Page: Results },
  { id: 'brojki', icon: 'trend-up', label: { mk: 'Бројки', en: 'Numbers' }, title: { mk: 'Во бројки', en: 'In numbers' }, Page: Numbers },
  { id: 'chitac', icon: 'eye-slash', label: { mk: 'Читач на екран', en: 'Screen reader' }, title: { mk: 'Чујте како слеп жител ја „чита“ страницата', en: 'Hear the page as a blind resident does' }, Page: Reader },
]

export const report: AppDef = {
  about: { mk: 'Алатката на едно место собира што не работи на официјалните сајтови, со линк кај секој пример за да проверите сами. Покажува и како слеп жител ја слуша страницата, за да биде јасно зошто грешките треба да се поправат.', en: 'The tool brings together what does not work on the official sites, with a link for every example so you can check it yourself. It also shows how a blind resident hears a page, to make clear why the faults need fixing.' },
  source: { label: { mk: new URL(TOWN.site).host, en: new URL(TOWN.site).host }, href: TOWN.site }, views,
}
