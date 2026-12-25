import type { ReactNode } from 'react'
import { useLang, useT, type T } from '../i18n'
import { FIELD, type checkCard, type FindingCardView } from './card'
import { STATE } from './page'
import './method.css'

type CheckView = ReturnType<typeof checkCard>
const w = (mk: string, en: string): T => ({ mk, en })

function Row({ k, children }: { k: T; children: ReactNode }) {
  const t = useT()
  return <><dt>{t(k)}</dt><dd>{children}</dd></>
}
function Part({ k, children }: { k: T; children: ReactNode }) {
  const t = useT()
  return <p><strong>{t(k)}: </strong>{children}</p>
}

/** The card, in the order of the standard. With a finding it shows the finding's card; without one, what its check fixes in advance. */
export function CardView({ check, finding }: { check: CheckView; finding?: FindingCardView }) {
  const t = useT()
  const { lang } = useLang()
  const r = check.requirement
  const c = finding?.certainty
  return (
    <dl className="icard">
      <Row k={FIELD.issue}><p>{t(finding ? finding.issue : check.ask)}</p></Row>
      <Row k={FIELD.labels}><p><span className="icard__label">{t(check.about)}</span> <span className="icard__label">{t(check.restsOn)}</span></p></Row>
      <Row k={FIELD.requirement}>
        <p>{t(r.text)}</p>
        {r.ours && <Part k={FIELD.ours}>{t(r.ours)}</Part>}
        <Part k={FIELD.source}>
          {r.url ? <a href={r.url} target="_blank" rel="noreferrer">{t(r.source)}{r.article ? `, ${t(r.article)}` : ''} ↗</a> : t(r.source)}
          {r.criteria.length > 0 && <> ({r.criteria.map((x, i) => <span key={x.sc}>{i > 0 && ', '}<a href={x.url} target="_blank" rel="noreferrer">{x.sc} ({x.level})</a></span>)})</>}
          {r.state !== 'own' && <>. {t(STATE[r.state])}</>}
        </Part>
        {r.state === 'own' ? <p>{t(r.copy)}</p> : <Part k={FIELD.copy}>{t(r.copy)}</Part>}
        {r.also.map((x) => (
          <Part key={x.url} k={FIELD.also}><a href={x.url} target="_blank" rel="noreferrer">{t(x.name)}, {t(x.article!)} ↗</a>. {t(x.copy)}</Part>
        ))}
        {finding?.local && (
          <Part k={FIELD.local}>{t(finding.local)}{finding.local.links.map((l) => <span key={l.url}> <a href={l.url} target="_blank" rel="noreferrer">{t(l.label)} ↗</a></span>)}</Part>
        )}
      </Row>
      <Row k={FIELD.test}>
        <p>{check.id}, {lang === 'mk' ? 'верзија' : 'version'} {check.version}: {t(check.ask)}</p>
        <Part k={FIELD.sample}>{t(check.test.sample)}</Part>
        <Part k={FIELD.steps}>{t(check.test.steps)}</Part>
        <Part k={FIELD.tool}>{t(check.test.tool)}</Part>
        <Part k={FIELD.saved}>{t(check.test.saved)}</Part>
        {finding && <Part k={FIELD.finding}>{t(finding.found)}</Part>}
      </Row>
      {finding && <Row k={FIELD.result}><p>{t(finding.result)}</p></Row>}
      <Row k={FIELD.fails}>
        {finding && <p><strong>{t(finding.outcomeWord)}.</strong> {t(finding.misses)}</p>}
        <Part k={FIELD.rule}>{t(check.rule)}</Part>
        {check.partly && <Part k={FIELD.partly}>{t(check.partly)}</Part>}
      </Row>
      <Row k={FIELD.why}><p>{t(check.why)}</p>{finding?.consequence && <Part k={FIELD.finding}>{t(finding.consequence)}</Part>}</Row>
      <Row k={FIELD.who}><p>{t(finding ? finding.who : check.who)}</p></Row>
      <Row k={FIELD.importance}>
        {finding
          ? <><p><strong>{t(finding.rating.word)}.</strong> {t(finding.rating.verdict)}</p><p>{t(check.importance.reason)}</p></>
          : <p><strong>{t(check.importance.level)}.</strong> {t(check.importance.reason)}</p>}
        {check.importance.open && <Part k={w('Отворено прашање', 'Open question')}>{t(check.importance.open)}</Part>}
      </Row>
      <Row k={FIELD.sure}>
        {c && <><p><strong>{t(c.word)}{c.score !== undefined && ` (${c.score})`}.</strong> {t(c.means)}</p><Part k={FIELD.finding}>{t(c.unsure)}</Part></>}
        <Part k={FIELD.limits}>{t(check.limits)}</Part>
      </Row>
      <Row k={FIELD.passes}><p>{t(check.passes)}</p></Row>
      <Row k={FIELD.next}><p>{t(finding ? finding.next : check.next)}</p></Row>
    </dl>
  )
}
