import { Notice } from '../components/Notice'
import { PageHead } from '../components/ui'
import { Pill } from '../components/Pill'
import { Stat } from '../components/Stat'
import { useRef } from 'react'
import { Fold } from '../components/Fold'
import { Rows } from '../components/Rows'
import { NlIcon, useStackLabels } from '../ui/nl'
import { Legal } from '../laws'
import { agencies } from '../agencies'
import { agencyCounts } from '../related'
import { useT } from '../i18n'
import { TOWN } from '../town'
import type { SchoolStatus } from '../town/types'

// this page is opened only for a town that has the table (App.tsx)
const SCHOOL_DUTIES = TOWN.schools ?? []
const IDS = Object.keys(SCHOOL_DUTIES[0]?.cells ?? {})
const TONE: Record<SchoolStatus, 'success' | 'warning' | 'danger' | 'neutral'> = { present: 'success', partly: 'warning', missing: 'danger', unchecked: 'neutral', na: 'neutral' }
const ICON: Record<SchoolStatus, string> = { present: 'check-circle', partly: 'dash-circle', missing: 'slash-circle', unchecked: 'question-circle', na: 'info-circle' }
const LABEL: Record<SchoolStatus, { mk: string; en: string }> = {
  present: { mk: 'Го има', en: 'Present' }, partly: { mk: 'Делумно пронајдено', en: 'Partly found' }, missing: { mk: 'Не е пронајдено', en: 'Not found' },
  unchecked: { mk: 'Не е проверено', en: 'Not checked' }, na: { mk: 'Не се однесува', en: 'Does not apply' },
}

/** What the law says the schools must publish: a table with one column per school, or, for many schools, one fold per duty. */
export function Schools() {
  const t = useT()
  const tableRef = useRef<HTMLDivElement>(null)
  useStackLabels(tableRef)
  const schools = IDS.map((id) => agencies().find((a) => a.id === id)!).filter(Boolean)
  const count = (id: string, s: SchoolStatus) => SCHOOL_DUTIES.filter((d) => d.cells[id].s === s).length
  // with many schools a table no longer fits a screen: one fold per duty, listing the schools, and one line per school above
  const many = IDS.length > 4
  const tally = (cells: SchoolStatus[]) => (['present', 'partly', 'missing', 'unchecked'] as const).map((s) => [s, cells.filter((c) => c === s).length] as const).filter(([, n]) => n)
  const words = (cells: SchoolStatus[], lang: 'mk' | 'en') => tally(cells).map(([s, n]) => `${LABEL[s][lang].toLowerCase()}: ${n}`).join(' · ')
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { label: { mk: 'Училиштата', en: 'The schools' } }]}
        docTitle={{ mk: 'Училиштата', en: 'The schools' }}
        eyebrow={{ mk: 'Што законот бара да биде јавно', en: 'What the law says must be public' }}
        title={IDS.length === 3 ? { mk: 'Три училишта и што мора да објават', en: 'Three schools and what they must publish' } : { mk: 'Што мора да објават училиштата', en: 'What the schools must publish' }}
        lead={{ mk: 'Секое училиште е јавна установа. Кај секоја обврска пишува кој закон ја пропишува и дали на сајтот на училиштето го најдовме тоа што се бара.', en: 'Every school is a public institution. For each duty we show the law and whether we found it on the school’s own site.' }}
      />
      <Notice kind="note"><p>{t({ mk: '„Не е пронајдено“ значи дека не е најдено на сајтот на училиштето, а не дека не постои никаде.', en: '“Not found” means not found on its site, not that it exists nowhere.' })}</p></Notice>
      {TOWN.notes?.schoolsNotRead && (
        <Notice kind="note" title={t({ mk: 'Што не е прочитано', en: 'What was not read' })}>
          {t(TOWN.notes.schoolsNotRead)}
        </Notice>
      )}
      {many ? (<>
        <h2>{t({ mk: 'По обврска', en: 'Duty by duty' })}</h2>
        {SCHOOL_DUTIES.map((d) => (
          <Fold key={d.id} title={t(d.short ?? d.what)}>
            <p>{t(d.what)}</p>
            <p className="source"><Legal>{t(d.basis)}</Legal></p>
            <p><strong>{t({ mk: words(IDS.map((id) => d.cells[id].s), 'mk'), en: words(IDS.map((id) => d.cells[id].s), 'en') })}</strong></p>
            <ul className="schoollist">
              {schools.map((a) => {
                const cell = d.cells[a.id]
                return (
                  <li key={a.id}><a href={`#/naodi?i=${a.id}`}>{t(a.name)}</a> <Pill tone={TONE[cell.s]} icon={ICON[cell.s]}>{t(LABEL[cell.s])}</Pill><p>{t(cell.note)}</p></li>
                )
              })}
            </ul>
          </Fold>
        ))}
        <h2>{t({ mk: 'По училиште', en: 'School by school' })}</h2>
        <Rows items={schools.map((a) => { const st = SCHOOL_DUTIES.map((d) => d.cells[a.id].s); return { href: `#/naodi?i=${a.id}`, title: a.name, text: { mk: words(st, 'mk'), en: words(st, 'en') } } })} />
      </>) : (<>
      <ul className="stats--light" aria-label={t({ mk: 'По училиште', en: 'By school' })}>
        {schools.map((a) => {
          const id = a.id, n = agencyCounts(a.id)
          return <Stat key={a.id} n={`${count(id, 'missing')}/${SCHOOL_DUTIES.length}`} icon="school" tone="red" label={t({ mk: `${t(a.name)}: непронајдени обврски · ${n.all} наоди`, en: `${t(a.name)}: duties we could not find · ${n.all} findings` })} href={`#/naodi?i=${a.id}`} />
        })}
      </ul>
      <div className="k-tablewrap k-stack" ref={tableRef}>
        <table className="utrecht-table">
          <caption className="utrecht-table__caption">{t({ mk: 'Обврска по обврска, училиште по училиште', en: 'Duty by duty, school by school' })}</caption>
          <thead className="utrecht-table__header">
            <tr className="utrecht-table__row">
              <th scope="col" className="utrecht-table__header-cell">{t({ mk: 'Што мора да се објави', en: 'What must be published' })}</th>
              {schools.map((a) => <th key={a.id} scope="col" className="utrecht-table__header-cell"><a href={`#/naodi?i=${a.id}`}>{t(a.name)}</a></th>)}
            </tr>
          </thead>
          <tbody className="utrecht-table__body">
            {SCHOOL_DUTIES.map((d) => (
              <tr key={d.id} className="utrecht-table__row">
                <th scope="row" className="utrecht-table__cell">
                  <strong>{t(d.what)}</strong>
                  <span className="source" style={{ display: 'block' }}><Legal>{t(d.basis)}</Legal></span>
                </th>
                {IDS.map((id) => {
                  const cell = d.cells[id]
                  return (
                    <td key={id} className="utrecht-table__cell">
                      <Pill tone={TONE[cell.s]} icon={ICON[cell.s]}>{t(LABEL[cell.s])}</Pill>
                      <span style={{ display: 'block', marginTop: 6 }}>{t(cell.note)}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>)}
      <p className="source"><NlIcon name="info-circle" size="sm" /> {TOWN.notes?.schoolsChecked && <>{t(TOWN.notes.schoolsChecked)} </>}{t({ mk: 'Сите наоди за училиштата, со извор: ', en: 'Every finding about the schools, with its source: ' })}<a href="#/naodi">{t({ mk: 'Записник', en: 'The record' })}</a>.</p>
    </div>
  )
}
