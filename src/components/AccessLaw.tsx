/**
 * The accessibility law's duties for the open place, as a row of cards that slides sideways: first those with a problem found, then
 * none found in what was tested, then not checked. No score and no verdict: the law applies to sites already online from 1 January 2027.
 * The rows are in the place's own law.json; tests/law.test.mjs holds them to the recorded results in each place's cards. A place
 * whose findings are not published shows the marks only, labelled as not reviewed (scripts/site.mjs strips the rest).
 * A duty with no result reads "not checked" with its reason. The wording was written by the assistant and marked reviewed on 19 December 2026 without being read.
 */
import { useT, type T } from '../i18n'
import { Notice } from './Notice'
import { Scroller } from './Hero'
import { NlIcon } from '../ui/nl'
import { DUTIES, NOT_YET, dutyFindings, type Duty } from '../accessDuties'
import { findingsHref } from '../related'
import { standingAndFixed } from '../fixed'
import { MODE, TOWN } from '../town'
import type { LawRow } from '../town/types'
import { byBody } from '../town/words'
import './access-law.css'

const LAW = 'https://portal.mdt.gov.mk/post-body-files/zakoni-mdt-file-YJSL.pdf'

/** What the law leaves out, that nobody reviewed this, and the law itself. */
export function LawFoot() {
  const t = useT()
  return <p className="alaw__foot">{t({ mk: 'Според Законот за пристапност, училиштата и градинките се изземени од дел од обврските (чл. 5), а дел од старите документи и снимки не се опфатени (чл. 3). Овој дел никој не го прегледал, ниту правник.', en: 'Under the accessibility law, schools and kindergartens are exempt from part of these duties (Art. 5), and some older documents and recordings are not covered (Art. 3). Nobody has reviewed this section, and no lawyer has checked it.' })} <a href={LAW} target="_blank" rel="noreferrer">{t({ mk: 'Законот (PDF)', en: 'The law (PDF, in Macedonian)' })}</a></p>
}

/** The article of a duty, and whether it is our reading that the article covers it. */
export function DutyArticle({ d }: { d: Duty }) {
  const t = useT()
  return <p className="sm-card__small">{t({ mk: `Член ${d.article}`, en: `Art. ${d.article}` })}{d.ours && <> · {t({ mk: 'наше толкување', en: 'our reading' })}</>}</p>
}

const STATES = {
  found: { icon: 'exclamation-triangle', label: { mk: 'Најден проблем', en: 'Problem found' } },
  none: { icon: 'check-circle', label: { mk: 'Не е најден во проверениот дел', en: 'None found in what was tested' } },
  open: { icon: 'question-circle', label: { mk: 'Не е проверено', en: 'Not checked' } },
}
export function DutyState({ state, label }: { state: keyof typeof STATES; label?: T }) {
  const t = useT()
  return <p className={`alaw__state alaw__state--${state}`}><NlIcon name={STATES[state].icon} size="sm" /> {t(label ?? STATES[state].label)}</p>
}

/** One duty of the law as a card in the row: on a place's page, and over all places on the home page (area/AreaLaw.tsx). */
export function DutyCard({ d, state, label, note, go }: { d: Duty; state: keyof typeof STATES; label?: T; note?: T; go?: { href: string; label: T } }) {
  const t = useT()
  return (
    <li className="sm-card">
      <div className="sm-card__top"><NlIcon name={d.icon} size="lg" /><DutyArticle d={d} /></div>
      <h3 id={`al-${d.id}`}>{t(d.title)}</h3>
      <p>{t(d.means)}</p>
      <div className="sm-card__end">
        <DutyState state={state} label={label} />
        {note && <p className="sm-card__small">{t(note)}</p>}
        {go && (
          <a className="sm-card__go" href={go.href} aria-describedby={`al-${d.id}`}>
            {t(go.label)}
            <span className="sm-btn sm-btn--green sm-btn--icon" aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </li>
  )
}

export function AccessLaw() {
  const t = useT()
  const entry = TOWN.law
  // a place with findings and no law.json shows nothing; a place nobody has checked shows every duty as not checked
  if (!entry && MODE !== 'unchecked') return null
  const rows: Record<string, LawRow> = entry?.rows ?? {}
  const draft = MODE === 'unchecked' && !!entry
  const duties = DUTIES.map((d) => {
    const r: LawRow = rows[d.id] ?? {}, found = dutyFindings(d.id)
    return { d, r, found, order: found.length || r.problem ? 0 : r.none ? 1 : 2 }
  }).sort((a, b) => a.order - b.order)
  const title = { mk: 'Законот за пристапност', en: 'The accessibility law' }
  return (
    <section className="home__block" aria-labelledby="access-law-h">
      <Scroller label={title} head={<>
        <h2 id="access-law-h">{t(title)}</h2>
        <p className="home__sub">{t({ mk: 'Јавните сајтови треба да може да ги користат сите, и оние што не гледаат, не слушаат или не користат глувче. За веб-сајтовите што веќе постојат, законот важи од 1 јануари 2027. Ова не е оценка дали некој го прекршил.', en: 'Everyone should be able to use a public website, including people who cannot see, hear or use a mouse. For websites already online, the law applies from 1 January 2027. This is not a judgement that anyone has broken it.' })}</p>
        {draft && <Notice kind="care">
          <p>{t({ mk: 'Овие ознаки се од прва проверка што никој уште не ја прегледал. Наодите зад нив не се објавени.', en: 'These marks come from a first check that nobody has reviewed yet. The findings behind them are not published.' })}</p>
        </Notice>}
      </>}>
        {duties.map(({ d, r, found, order }) => {
          // fixed findings are not counted, as on the findings page
          const n = standingAndFixed(found.map((x) => ({ n: x }))).standing.length
          return (
            <DutyCard key={d.id} d={d} state={order === 0 ? 'found' : r.none ? 'none' : 'open'} note={r.note ?? (order === 2 ? (entry || d.always ? d.why : NOT_YET) : undefined)}
              go={found.length === 0 ? undefined : found.length === 1
                ? { href: `#/naodi?id=${found[0]}`, label: { mk: 'Видете го наодот', en: 'See the finding' } }
                : { href: findingsHref({ l: d.id }), label: { mk: `Видете ги наодите (${n})`, en: `See the findings (${n})` } }} />
          )
        })}
      </Scroller>
      <div className="k-container">
        <LawFoot />
        {entry?.earlierMethod && <p className="alaw__foot">{t(byBody({ mk: 'Наодите за оваа општина се објавени според поранешниот метод, пред сегашниот список на проверки.', en: 'The findings for this municipality were published by the earlier method, before the present list of checks.' }, { mk: 'Наодите за Градот се објавени според поранешниот метод, пред сегашниот список на проверки.', en: 'The findings for the City were published by the earlier method, before the present list of checks.' }))}</p>}
      </div>
    </section>
  )
}
