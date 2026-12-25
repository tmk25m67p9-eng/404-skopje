import { RecheckTag } from './Recheck'
/**
 * The findings read as a few problems (the default of #/naodi for a town that has stories, in its stories.ts; #/naodi?v=all is the plain list).
 * A story only groups findings that are already in the register: nothing is removed, renumbered or reworded. What no story takes up is
 * in the full list and under its institution, and every finding keeps its own page.
 */
import { useT } from '../i18n'
import { TOWN } from '../town'
import { NlIcon } from '../ui/nl'
import { weightOf, headline, severityOf } from '../priority'
import { placeStories, type PlaceStory } from '../stories'
import type { Entry } from '../record'

export const headlineOf = (r: Entry, t: ReturnType<typeof useT>) => {
  const sev = severityOf(r.n),
    hl = TOWN.headlines?.[r.n]
  return sev ? t(sev.headline) : hl ? t(hl) : headline(t(r.item.what)).title
}

function Row({ r }: { r: Entry }) {
  const t = useT()
  const w = weightOf(r.n, r.area, r.item.kind)
  return (
    <li className={`storyrow storyrow--w${w}`}>
      <a href={`#/naodi?id=${r.n}`}>{headlineOf(r, t)}</a> <RecheckTag n={r.n} />
    </li>
  )
}

function FindingRows({ rows }: { rows: Entry[] }) {
  return <ul className="storyrows">{rows.map((r) => <Row key={r.n} r={r} />)}</ul>
}

/** aside: the ways to the other views, shown beside the counting sentence so the main problems come first. */
export function StoriesView({ rows }: { rows: Entry[] }) {
  const t = useT()
  const stories = placeStories()
  const byN = new Map(rows.map((r) => [r.n, r]))
  const pick = (ns: number[]) => ns.map((n) => byN.get(n)).filter((r): r is Entry => !!r)
  const main = stories.filter((s) => !s.def.minor)

  // a plain function, not a component: a component declared in here would be rebuilt on every redraw and lose focus
  const card = (s: PlaceStory, n?: number) => {
    const leverRows = pick(s.facts?.lever ? s.facts.lever.findings : s.lever)
    return (
      <article key={s.def.id} className="story" id={s.def.id}>
        <h3>{n !== undefined && <span className="story__n">{n}</span>}{t(s.facts?.headline ?? s.def.headline)}</h3>
        {s.facts ? <p className="story__why">{t(s.facts.why)}</p> : (
          <>
            <p className="story__why">{t(s.def.lead)}</p>
            <p className="story__found"><strong>{t({ mk: 'Што е најдено: ', en: 'What was found: ' })}</strong></p>
            <FindingRows rows={pick(s.problems.slice(0, 3))} />
          </>
        )}
        <p className="story__who"><strong>{t({ mk: 'Кого засега: ', en: 'Who it affects: ' })}</strong>{t(s.def.who)}</p>
        <p className="story__fix"><strong>{t({ mk: 'Што би помогнало: ', en: 'What would help: ' })}</strong>{t(s.def.fix)}</p>
        {leverRows.length > 0 && (
          <p className="story__lever"><strong>{t({ mk: 'Веќе е правено: ', en: 'It has been done: ' })}</strong>
            {s.facts?.lever ? <>{t(s.facts.lever.text)} </> : null}
            {leverRows.map((r, i) => <span key={r.n}>{i > 0 && ', '}<a className="intext" href={`#/naodi?id=${r.n}`}>{s.facts?.lever ? t({ mk: `наод ${r.n}`, en: `finding ${r.n}` }) : headlineOf(r, t)}</a></span>)}
          </p>
        )}
        <details className="story__ev">
          <summary>{t(s.problems.length === 1 ? { mk: 'Видете го наодот', en: 'See the finding' } : { mk: `Видете ги наодите (${s.problems.length})`, en: `See the findings (${s.problems.length})` })}<NlIcon name="chevron-down" size="md" /></summary>
          <FindingRows rows={pick([...s.problems, ...s.fixed])} />
        </details>
      </article>
    )
  }

  return (
    <section className="stories" aria-label={t({ mk: 'Главни проблеми', en: 'Main problems' })}>
      <h2 className="sr-only">{t({ mk: 'Главни проблеми', en: 'Main problems' })}</h2>
      {main.map((s, i) => card(s, i + 1))}
    </section>
  )
}
