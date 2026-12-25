import { useEffect, useState } from 'react'
import { TOWN } from '../town'
import { PageHead } from '../components/ui'
import { Fold } from '../components/Fold'
import { Rows } from '../components/Rows'
import { useT, type T } from '../i18n'
import { STATUS_ICON } from '../icons'
import { NlIcon } from '../ui/nl'
import { Legal } from '../laws'
import { byBody } from '../town/words'
import { SourceCopy } from '../components/SourceCopy'

type P = { n: number; area: string; commitment: string; status: string; note: string; ref?: string }
// this page is opened only for a town that has the list (App.tsx)
const PROMISES = TOWN.promises!
const ALL: P[] = PROMISES?.commitments ?? []

// One word, one symbol, one colour per status. Never colour alone.
const ST: Record<string, { word: T; cls: string }> = {
  present: { word: { mk: 'Да, го има', en: 'Yes, it is there' }, cls: 'ok' },
  partly: { word: { mk: 'Делумно пронајдено', en: 'Partly found' }, cls: 'part' },
  'not found (searched)': { word: { mk: 'Не го најдовме', en: 'I could not find it' }, cls: 'no' },
  'not checked': { word: { mk: 'Уште не е проверено', en: 'Not checked yet' }, cls: 'unk' },
}
const st = (s: string) => ST[s] ?? ST['not checked']

const AREA_EN: Record<string, string> = {
  '2.1': 'Who the municipality is', '2.2': 'The mayor', '2.3': 'The council', '2.4': 'Administration', '2.5': 'Services to citizens',
  '2.6.1': 'The budget', '2.6.2': 'Taxes', '2.6.3': 'Municipal property', '2.7': 'Town planning', '2.8': 'Environment', '2.9': 'Building land',
  '2.10': 'Public utilities', '2.11': 'Education', '2.12': 'Social and child care', '2.13': 'Culture', '2.14': 'Sport', '2.15': 'Local economy',
  '2.16': 'Equal opportunities', '2.17': 'Access to information', '2.18': 'Youth council', '2.19': 'Inspections', '2.20': 'System 48',
  '2.21': 'Tourist office', '2.22': 'Public companies', '2.23': 'Civic organisations',
}
const key = (a: string) => a.match(/^(\d+(?:\.\d+)+)\./)![1]
const areaMk = (a: string) => a.replace(/^[\d.]+\s*/, '')
const areas = Array.from(new Set(ALL.map((p) => p.area)))

function useQ() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [q, setQ] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => { setQ(read()); window.scrollTo(0, 0) }; window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return q
}

function Status({ s, big }: { s: string; big?: boolean }) {
  const t = useT()
  const x = st(s)
  return <span className={`pstatus pstatus--${x.cls}${big ? ' pstatus--big' : ''}`}><NlIcon name={STATUS_ICON[s] ?? STATUS_ICON['not checked']} size={big ? 'lg' : 'sm'} />{t(x.word)}</span>
}

const counts = (rows: P[]) => ({
  present: rows.filter((r) => r.status === 'present').length,
  partly: rows.filter((r) => r.status === 'partly').length,
  no: rows.filter((r) => r.status === 'not found (searched)').length,
  unk: rows.filter((r) => r.status === 'not checked').length,
})

export function Promises() {
  const t = useT()
  const q = useQ()
  const n = Number(q.get('n'))
  const area = q.get('area')
  const one = n ? ALL.find((p) => p.n === n) : undefined
  if (one) return <One p={one} />
  if (area) return <Area k={area} />
  const c = counts(ALL)
  return (
    <div className="k-container page elder">
      <PageHead
        trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { label: byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' }) }]}
        docTitle={byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' })}
        title={byBody({ mk: 'Што ветила општината дека ќе ви покаже', en: 'What the municipality promised to show you' }, { mk: 'Што градот ветил дека ќе ви покаже', en: 'What the City promised to show you' })}
        lead={byBody({ mk: `Општината сама состави список на ${ALL.length} работи што ќе ги објави за граѓаните. Проверивме дали ги објавила.`, en: `The municipality wrote its own list of ${ALL.length} things it would publish for citizens. We checked whether it did.` }, { mk: `Градот сам состави список од ${ALL.length} работи што ќе ги објави за граѓаните. Ние проверивме дали ги објавил.`, en: `The City wrote its own list of ${ALL.length} things it would publish for citizens. We checked whether it did.` })}
      />
      <p className="summaryline">{t({ mk: `Има ${c.present}, делумно се пронајдени ${c.partly}, не се пронајдени ${c.no}, а не се проверени ${c.unk}.`, en: `${c.present} found, ${c.partly} only in part, ${c.no} not found, ${c.unk} not checked.` })}</p>
      <h2>{t({ mk: 'Изберете тема', en: 'Pick a topic' })}</h2>
      <Rows items={areas.map((a) => { const rows = ALL.filter((p) => p.area === a); const cc = counts(rows); return { href: `#/obvrski/vetuvanja?area=${encodeURIComponent(key(a))}`, title: { mk: areaMk(a), en: AREA_EN[key(a)] ?? areaMk(a) }, meta: { mk: `${cc.present} од ${rows.length} има`, en: `${cc.present} of ${rows.length} found` } } })} />
      <Fold title={t({ mk: 'Како проверувавме', en: 'How it was checked' })}>
        <p>{t(PROMISES.searched)}</p>
        <p className="source">{t({ mk: 'Извор на списокот: ', en: 'Source of the list: ' })}<a href={PROMISES.url}>{t(byBody({ mk: 'Програма за активна транспарентност 2026 (PDF на општината)', en: 'Programme for Active Transparency 2026 (municipality’s PDF)' }, { mk: 'Програма за активна транспарентност 2026 (PDF на градот)', en: 'Programme for Active Transparency 2026 (the City’s PDF)' }))}</a>. {t({ mk: 'Текстот на ветувањата е оригинален, на македонски.', en: 'The promise texts are the original Macedonian.' })}</p>
      </Fold>
    </div>
  )
}

function Area({ k }: { k: string }) {
  const t = useT()
  const rows = ALL.filter((p) => key(p.area) === k)
  if (!rows.length) return <div className="k-container page elder"><p>{t({ mk: 'Нема таква тема.', en: 'No such topic.' })} <a href="#/obvrski/vetuvanja">{t({ mk: 'Назад', en: 'Back' })}</a></p></div>
  const name = { mk: areaMk(rows[0].area), en: AREA_EN[k] ?? areaMk(rows[0].area) }
  return (
    <div className="k-container page elder">
      <PageHead trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { href: '#/obvrski/vetuvanja', label: byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' }) }, { label: name }]} title={name} lead={{ mk: `${rows.length} ветувања. Изберете едно за да видите повеќе.`, en: `${rows.length} promises. Choose one to see more.` }} />
      <ul className="plist">
        {rows.map((p) => (
          <li key={p.n} className="pitem">
            <Status s={p.status} />
            <a className="pitem__text" href={`#/obvrski/vetuvanja?n=${p.n}`}>{p.commitment.replace(/^[-–\s]+/, '').slice(0, 140)}{p.commitment.length > 140 ? '…' : ''}</a>
          </li>
        ))}
      </ul>
      <p><a className="pback" href="#/obvrski/vetuvanja">← {t({ mk: 'Назад кон темите', en: 'Back to topics' })}</a></p>
    </div>
  )
}

function One({ p }: { p: P }) {
  const t = useT()
  const k = key(p.area)
  const idx = ALL.findIndex((x) => x.n === p.n)
  const prev = ALL[idx - 1]
  const next = ALL[idx + 1]
  const name = { mk: areaMk(p.area), en: AREA_EN[k] ?? areaMk(p.area) }
  return (
    <div className="k-container page elder">
      <PageHead trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { href: '#/obvrski/vetuvanja', label: byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' }) }, { href: `#/obvrski/vetuvanja?area=${k}`, label: name }, { label: { mk: `Ветување ${p.n}`, en: `Promise ${p.n}` } }]} title={{ mk: `Ветување ${p.n}`, en: `Promise ${p.n}` }} />
      <section className="pcard" aria-labelledby="p-said">
        <h2 id="p-said">{t(byBody({ mk: 'Што пишува општината', en: 'What the municipality wrote' }, { mk: 'Што пишува градот', en: 'What the City wrote' }))}</h2>
        <p className="pquote"><Legal>{p.commitment}</Legal></p>
      </section>
      <section className="pcard" aria-labelledby="p-found">
        <h2 id="p-found">{t({ mk: 'Што најдовме', en: 'What I found' })}</h2>
        <Status s={p.status} big />
        <p><Legal>{p.note || t({ mk: 'Нема дополнителна белешка.', en: 'No further note.' })}</Legal></p>
        {p.ref && <p><a className="pbutton" href={p.ref}>{t(byBody({ mk: 'Отворете го изворот на општината', en: 'Open the municipality’s page' }, { mk: 'Отворете го изворот на градот', en: 'Open the City’s page' }))}</a></p>}
      </section>
      <section className="pcard" aria-labelledby="p-where">
        <h2 id="p-where">{t({ mk: 'Од каде е ветувањето', en: 'Where the promise comes from' })}</h2>
        <p>{t({ mk: `Точка ${p.n} во „Програма за активна транспарентност 2026“, дел ${p.area}.`, en: `Item ${p.n} in the “Programme for Active Transparency 2026”, section ${p.area}.` })}</p>
        <p><a href={PROMISES.url}>{t({ mk: 'Отворете ја програмата (PDF)', en: 'Open the programme (PDF)' })}</a> · <SourceCopy doc="programme" /></p>
      </section>
      <nav className="pager" aria-label={t({ mk: 'Следно', en: 'Next' })}>
        {prev ? <a className="pbutton pbutton--ghost" href={`#/obvrski/vetuvanja?n=${prev.n}`}>← {t({ mk: 'Претходно', en: 'Previous' })}</a> : <span />}
        <a className="pbutton pbutton--ghost" href={`#/obvrski/vetuvanja?area=${k}`}>{t({ mk: 'Сите во темата', en: 'All in this topic' })}</a>
        {next ? <a className="pbutton pbutton--ghost" href={`#/obvrski/vetuvanja?n=${next.n}`}>{t({ mk: 'Следно', en: 'Next' })} →</a> : <span />}
      </nav>
    </div>
  )
}
