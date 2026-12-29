import { KIND, useKind } from '../kinds'
import type { ReactNode } from 'react'
import { NlBreadcrumb, NlBreadcrumbItem } from '../ui/nl'
import { useT, type T } from '../i18n'
import { NlIcon } from '../ui/nl'
import { Legal } from '../laws'
import { AREA, MODE, MULTI, TOWN } from '../town'

function isT(v: unknown): v is T {
  return typeof v === 'object' && v !== null && 'mk' in v && 'en' in v
}

/** On a phone a long title is set smaller, so that no heading runs over four lines. */
const titleSize = (s: string) => (s.length > 80 ? 'h1--vlong h1--xlong' : s.length > 70 ? 'h1--vlong' : s.length > 44 ? 'h1--long' : undefined)

/** A verifiable fact about how things are today, with where it came from. */
export function Fact({ big, label, source, href, garble }: { big: ReactNode | T; label: T; source?: T; href?: string; garble?: boolean }) {
  const t = useT()
  const shown = isT(big) ? t(big) : big
  return (
    <div className="fact">
      <div className="fact__big">{garble ? <span className="garble">{shown}</span> : shown}</div>
      <p className="fact__label"><Legal>{t(label)}</Legal></p>
      {source && (
        <p className="fact__source">
          {href ? <a href={href} target="_blank" rel="noreferrer">{t(source)}</a> : t(source)}
        </p>
      )}
    </div>
  )
}

/** Placeholder shown (in dev only, since unready checks are hidden in builds) where a town has no data yet. */
export function Missing({ what }: { what: T }) {
  const t = useT()
  return (
    <div className="missing">
      <strong>{t({ mk: 'Недостасува:', en: 'Missing:' })}</strong> {t(what)}
    </div>
  )
}

/** Just the breadcrumb, for pages that keep their own heading. Inside one of several places it starts with the area, then the place. */
export function Trail({ trail }: { trail: { href?: string; label: T }[] }) {
  const t = useT()
  const inside = MULTI && MODE !== 'area'
  return (
    <NlBreadcrumb ariaLabel={t({ mk: 'Патека', en: 'Breadcrumb' })}>
      {inside && <NlBreadcrumbItem href="#/" area>{t(AREA.name)}</NlBreadcrumbItem>}
      <NlBreadcrumbItem href="#/">{t(inside ? TOWN.name : { mk: 'Почетна', en: 'Home' })}</NlBreadcrumbItem>
      {trail.map((c, i) => <NlBreadcrumbItem key={i} href={c.href}>{t(c.label)}</NlBreadcrumbItem>)}
    </NlBreadcrumb>
  )
}

/** Breadcrumb, then one rounded panel holding the title, then the lead: the head of every inner page. */
/** `label`: a tool's strip over the title, in place of the badge. `art`: its drawing beside the title, on a wide screen. */
export function PageHead({ trail, title, lead, children, docTitle, label, art, intro }: { trail: { href?: string; label: T }[]; eyebrow?: T; title: T; lead?: T; children?: ReactNode; docTitle?: T; label?: ReactNode; art?: ReactNode; /** a short paragraph in the title card, under the title */ intro?: T }) {
  const t = useT()
  const kind = useKind()
  const heading = <h1 className={titleSize(t(title))} data-doc-title={docTitle ? t(docTitle) : undefined}>{t(title)}</h1>
  return (
    <div className={`pagehead${kind ? ` pagehead--${kind}` : ''}`}>
      <Trail trail={trail} />
      <div className="sm-head">
        {label}
        <div className="sm-head__band">
          {/* findings carry no badge (heading, red line and tint say it); tools do, because it warns they are not official services */}
          {!label && kind && kind !== 'findings' && <p className={`kindbadge kindbadge--${kind}`}><NlIcon name={KIND[kind].icon} size="md" /> {t(KIND[kind].badge)}</p>}
          {intro ? <div className="sm-head__text">{heading}<p>{t(intro)}</p></div> : heading}
          {art}
        </div>
      </div>
      {lead && <p className="lead sm-lead">{t(lead)}</p>}
      {children}
    </div>
  )
}


export { Button } from '../ui/button'
