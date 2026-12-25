import { NlIcon } from '../ui/nl'
import type { ReactNode } from 'react'

/** A big number with a label and an icon: the unit of the hero band and every page header. */
export function Stat({ n, label, note, icon, tone = 'ink', href, onClick, pressed }: { n: ReactNode; label: ReactNode; note?: ReactNode; icon: string; tone?: 'ink' | 'red' | 'amber' | 'green'; href?: string; onClick?: () => void; pressed?: boolean }) {
  const body = (
    <>
      <NlIcon name={icon} size="lg" className="stat__icon" />
      <span className="stat__n">{n}</span>
      <span className="stat__label">{label}</span>
      {note && <span className="stat__note">{note}</span>}
    </>
  )
  return (
    <li className={`stat stat--${tone}`}>
      {href ? (
        <a className="stat__in" href={href}>
          {body}
        </a>
      ) : onClick ? (
        <button type="button" className="stat__in stat__btn" aria-pressed={pressed} onClick={onClick}>
          {body}
        </button>
      ) : (
        <span className="stat__in">{body}</span>
      )}
    </li>
  )
}
