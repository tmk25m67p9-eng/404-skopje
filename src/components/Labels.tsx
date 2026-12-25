import { useEffect, useState } from 'react'
import { Pill } from './Pill'
import { useLang, useT } from '../i18n'
import { elsewhere, type Same } from '../elsewhere'
import { sorted } from '../smart/placeList'
import { WEIGHTS, weightOf, severityOf } from '../priority'
import { MULTI, PLACES, TOWN } from '../town'
import { problemById, topicById, type ProblemId, type TopicId, EVIDENCE } from '../taxonomy'
import { readNext, findingsHref } from '../related'
import type { Entry } from '../record'

/** The three labels on a card or a finding: importance, kind of problem, and (on a finding page) the topic. Each is an info pill: it explains, it does not navigate. */
export function ImportancePill({ r }: { r: Entry }) {
  const t = useT()
  const w = weightOf(r.n, r.area, r.item.kind)
  return <Pill tone={w === 1 ? 'danger' : w === 2 ? 'warning' : 'neutral'} weight={w} tip={t(WEIGHTS[w].means)}>{t(WEIGHTS[w].label)}</Pill>
}

/** How sure we are, next to the importance: a badge like its neighbours, and the one that leads to where the method page explains it. */
export function CertaintyLink({ r }: { r: Entry }) {
  const t = useT()
  return <Pill tone="neutral" href="#/za-proektot/metod#sigurnost">{t({ mk: 'Сигурност: ', en: 'Certainty: ' })}{t(EVIDENCE[r.evidence].label)}</Pill>
}

export function ProblemPill({ id }: { id: ProblemId }) {
  const t = useT()
  const p = problemById(id)
  return <Pill tone={id === 'on-record' ? 'primary' : 'neutral'} icon={p.icon} tip={t(p.means)}>{t(p.label)}</Pill>
}

export function TopicPill({ id, link }: { id: TopicId; link?: boolean }) {
  const t = useT()
  const x = topicById(id)
  return <Pill tone="neutral" icon={x.icon} tip={link ? undefined : t(x.means)} href={link ? findingsHref({ t: id }) : undefined}>{t(x.label)}</Pill>
}

/**
 * Cross-links are of four kinds only: up (breadcrumb), evidence (source), action (the request) and these related findings,
 * at most three from the same main problem or the same institution, then the same problem in other municipalities.
 */
export function ReadNext({ r }: { r: Entry }) {
  const t = useT()
  const next = readNext(r)
  return (
    <aside className="readnext" aria-label={t({ mk: 'Други наоди', en: 'Other findings' })}>
      <div className="k-container readnext__in">
      {next.length > 0 && (
    <section aria-labelledby="rn-h">
      <h2 id="rn-h">{t({ mk: `Уште наоди за ${TOWN.fullName.mk}`, en: `More findings for the ${TOWN.fullName.en}` })}</h2>
      <ul className="linklist">
        {next.map((x) => <li key={x.n}><a href={`#/naodi?id=${x.n}`}>{t(severityOf(x.n)?.headline ?? TOWN.headlines?.[x.n] ?? x.item.what)}</a></li>)}
      </ul>
    </section>
      )}
      {MULTI && <Elsewhere key={r.n} n={r.n} />}
      </div>
    </aside>
  )
}

/** The same problem in other municipalities, by name and never by how many or how bad. Three stand open, the rest behind one press. */
function Elsewhere({ n }: { n: number }) {
  const t = useT()
  const { lang } = useLang()
  const [groups, setGroups] = useState<Same[][]>([])
  useEffect(() => { let live = true; import('virtual:same-problem').then((m) => { if (live) setGroups(m.default) }, () => {}); return () => { live = false } }, [])
  const found = new Map(elsewhere(groups, TOWN.slug, n).map((x) => [x[0], x]))
  const rows = sorted(PLACES, lang).flatMap((p) => { const x = found.get(p.slug); return x ? [{ p, x }] : [] })
  if (!rows.length) return null
  const cut = rows.length > 4 ? 3 : rows.length // never one alone behind the press
  const list = (part: typeof rows) => (
    <ul className="linklist linklist--places">
      {part.map(({ p, x }) => <li key={p.slug}><strong>{t(p.name)}</strong> <a href={`#/${p.slug}/naodi?id=${x[1]}`}>{t({ mk: x[2], en: x[3] })}</a></li>)}
    </ul>
  )
  return (
    <section aria-labelledby="else-h">
      <h2 id="else-h">{t({ mk: 'Слични наоди во други општини', en: 'Similar findings in other municipalities' })}</h2>
      {list(rows.slice(0, cut))}
      {cut < rows.length && <details className="morelinks"><summary>{t({ mk: `Уште ${rows.length - cut} општини`, en: `${rows.length - cut} more municipalities` })}</summary>{list(rows.slice(cut))}</details>}
    </section>
  )
}
