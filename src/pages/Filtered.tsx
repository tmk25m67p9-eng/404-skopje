/** The findings as one list, narrowed by the filters in the address. Every match is shown, grouped by importance. */
import { Notice } from '../components/Notice'
import { UnreadLine } from '../components/ReadBy'
import type { ReactNode } from 'react'
import { NlIcon } from '../ui/nl'
import { longDate, useT, type T } from '../i18n'
import { TOWN } from '../town'
import { agencies, MARK_LABEL, type Agency, type Mark } from '../agencies'
import type { Filters } from '../related'
import { DUTIES } from '../accessDuties'
import { TOPICS, topicById } from '../taxonomy'
import { weightOf, impactRank } from '../priority'
import { standingAndFixed } from '../fixed'
import type { Entry } from '../record'
import { placeStories } from '../stories'
import { headlineOf } from '../components/Stories'
import { KEYS, LEVELS, SHARED, filterLabel, levelLabel, levelOf, matching, splitByInstitution, withoutInstitution, type Level } from '../components/FindingFilters'
import { Pill } from '../components/Pill'
import { PlacePick } from '../components/PlacePick'
import { PageHead } from '../components/ui'
import { Legal } from '../laws'
import { CertaintyLink } from '../components/Labels'
import { FixedLink } from './Fixed'
import { RecheckTag } from '../components/Recheck'

/** One finding in a list: what it is and where it belongs. Everything else is on its own page. */
function FindingCard({ r, oneTopic, as: As }: { r: Entry; oneTopic: boolean; as: 'h3' | 'h4' }) {
  const t = useT()
  const w = weightOf(r.n, r.area, r.item.kind)
  return (
    <article className={`frow frow--w${w}`}>
      <As><a href={`#/naodi?id=${r.n}`}>{headlineOf(r, t)}</a></As>
      {/* the heading above already says the importance */}
      {!oneTopic && <p>{t(topicById(r.topic).label)}</p>}
      <p><CertaintyLink r={r} /> <RecheckTag n={r.n} /></p>
    </article>
  )
}

function Groups({ rows: every, oneTopic, head: Head }: { rows: Entry[]; oneTopic: boolean; head: 'h2' | 'h3' }) {
  const t = useT()
  const { standing: rows, fixed } = standingAndFixed(every)
  const card = Head === 'h2' ? 'h3' : 'h4'
  const sorted = (v: Level) => rows.filter((r) => levelOf(r) === v).sort((a, b) => (v === 'info' ? weightOf(a.n, a.area, a.item.kind) - weightOf(b.n, b.area, b.item.kind) : impactRank(a.area) - impactRank(b.area)) || a.n - b.n)
  return (
    <>
      {LEVELS.map((v) => {
        const list = sorted(v)
        if (!list.length) return null
        return (
          <section key={v} className={`impgroup impgroup--${v}`}>
            <Head>{t(levelLabel(v))} <span className="impgroup__n">{list.length}</span></Head>
            {v === 'info' && <Notice kind="note"><p>{t({ mk: 'Ова не се грешки на сајтовите, но вреди да ги знаете.', en: 'Not faults in the websites, but worth knowing.' })}</p></Notice>}
            <div className="fgrid">{list.map((r) => <FindingCard key={r.n} r={r} oneTopic={oneTopic} as={card} />)}</div>
          </section>
        )
      })}
      {fixed.length > 0 && (
        <section className="impgroup impgroup--fixed">
          <Head>{t({ mk: 'Поправени', en: 'Fixed' })} <span className="impgroup__n">{fixed.length}</span></Head>
          <div className="fgrid">{fixed.map((r) => <FindingCard key={r.n} r={r} oneTopic={oneTopic} as={card} />)}</div>
        </section>
      )}
    </>
  )
}

function Block({ title, items, icon }: { title: string; items?: Agency['available']; icon: string }) {
  const t = useT()
  if (!items?.length) return null
  return (
    <section className="hubsec">
      <h2><NlIcon name={icon} size="lg" /> {title}</h2>
      <ul className="related">
        {items.map((it, i) => (
          <li key={i}><span className="related__row"><Pill tone={it.mark === 'V' ? 'success' : it.mark === 'S' ? 'primary' : 'neutral'} tip={t(MARK_LABEL[it.mark as Mark])}>{it.mark}</Pill><span><Legal>{t(it.text)}</Legal></span></span></li>
        ))}
      </ul>
    </section>
  )
}

/** The heading and breadcrumb of a view: the filter's name. */
function headOf(f: Filters): { title: T; crumb: T } {
  const k = KEYS.find((x) => f[x])!, label = filterLabel(k, f[k]!)
  if (k === 'v' && f.v !== 'all') return { title: { mk: `Наоди: ${label.mk}`, en: `Findings: ${label.en}` }, crumb: label }
  return { title: label, crumb: label }
}

export function Filtered({ f, data }: { f: Filters; data: ReactNode }) {
  const t = useT()
  const { title, crumb } = headOf(f)
  const a = agencies().find((x) => x.id === f.i)
  const topic = TOPICS.find((x) => x.id === f.t)
  const story = placeStories().find((s) => s.def.id === f.p)
  const lead = a ? a.role : topic ? topic.question : story ? (story.facts?.why ?? story.def.lead) : DUTIES.find((x) => x.id === f.l)?.means
  const rows = matching(f), { standing, fixed } = standingAndFixed(rows)
  const split = a ? splitByInstitution(withoutInstitution(f), a.id) : null
  // a list that can only ever hold one topic does not repeat it on every row
  const oneTopic = new Set(rows.map((r) => r.topic)).size === 1
  const stateBody = a?.kind === 'state' ? a : undefined
  return (
    <div className="k-container page">
      <PageHead trail={[{ href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' } }, { label: crumb }]} title={title} lead={lead}>
        {a?.site && <p className="source"><a href={a.site} target="_blank" rel="noreferrer">{a.site.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗</a></p>}
      </PageHead>
      {stateBody ? (
        <>
          <Block title={t({ mk: 'Што е достапно', en: 'What is available' })} items={stateBody.available} icon="check-circle" />
          <Block title={t({ mk: 'Што го нема или не е ажурно', en: 'What is not, or is out of date' })} items={stateBody.missing} icon="slash-circle" />
          <Block title={t({ mk: 'Што треба редовно да се објавува', en: 'What should be published regularly' })} items={stateBody.regular} icon="calendar-check" />
          <p className="source"><Legal>{t({ mk: `V: проверено во извор${TOWN.notes?.stateChecked ? ` на ${longDate(TOWN.notes.stateChecked, 'mk')}` : ''}. S: од сајтот на самата институција. U: не е проверено. Законот за користење на податоците од јавниот сектор ги опфаќа и овие органи; судовите се надвор од инспекцискиот надзор по тој закон (чл. 13).`, en: `V: verified at the source${TOWN.notes?.stateChecked ? ` on ${longDate(TOWN.notes.stateChecked, 'en')}` : ''}. S: from the body’s own page. U: not verified. The Law on the Use of Public Sector Data covers these bodies too (Art. 4); courts are outside inspection under that law (Art. 13).` })}</Legal></p>
        </>
      ) : (
        <>
          {f.v === 'all' && <><UnreadLine /><FixedLink /></>}
          <p className="fcount" aria-live="polite">{t({ mk: `Наоди: ${standing.length}`, en: `Findings: ${standing.length}` })}{fixed.length > 0 && t({ mk: ` · Поправени, што не се бројат: ${fixed.length}`, en: ` · Fixed, not counted: ${fixed.length}` })}</p>
          {rows.length === 0 && <p>{t({ mk: 'Нема наоди во овој список.', en: 'There are no findings in this list.' })}</p>}
          {split ? (
            <>
              {split.own.length > 0 && (
                <section aria-labelledby="own-h">
                  <h2 id="own-h" className="sr-only">{t({ mk: `Наоди за ${t(a!.name)}`, en: `Findings for ${t(a!.name)}` })}</h2>
                  <Groups rows={split.own} oneTopic={oneTopic} head="h3" />
                </section>
              )}
              {split.shared.length > 0 && (
                <section id="zaednicki" className="sharedgroup" aria-labelledby="shared-h">
                  <h2 id="shared-h">{t(SHARED)} <span className="impgroup__n">{standingAndFixed(split.shared).standing.length}</span></h2>
                  <Groups rows={split.shared} oneTopic={oneTopic} head="h3" />
                </section>
              )}
            </>
          ) : <Groups rows={rows} oneTopic={oneTopic} head="h2" />}
        </>
      )}
      {!placeStories().length && f.v === 'all' && <PlacePick />}
      {data}
    </div>
  )
}
