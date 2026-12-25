import type { ReactNode } from 'react'
import { NlIcon, NlTooltip } from '../ui/nl'

type PillTone = 'neutral' | 'danger' | 'warning' | 'primary' | 'success'

/**
 * A pill has two states, used where each makes sense:
 *  - info (default): a label with an explanation on hover or focus. It does NOT navigate. Use it to describe the thing you are reading.
 *  - toggle: a filter chip (a button that is pressed or not). Use it only in a filter bar, so tags can be used to sort and scan a list.
 *  - link: a pill that goes somewhere, marked with an arrow and a filled hover. Use it only where going there is the point
 *    (a "keep exploring" row, a filter), never as decoration on every card.
 */
export function Pill({ children, tone = 'neutral', icon, tip, href, onToggle, pressed, weight }: { children: ReactNode; tone?: PillTone; icon?: string; tip?: string; href?: string; onToggle?: () => void; pressed?: boolean; weight?: number }) {
  if (onToggle) {
    return <button type="button" className={`pill pill--toggle pill--${tone}`} aria-pressed={!!pressed} onClick={onToggle}>{icon && <NlIcon name={icon} size="sm" />}{children}</button>
  }
  if (href) {
    return (
      <a className={`pill pill--link pill--${tone}`} href={href}>
        {icon && <NlIcon name={icon} size="sm" />}{children}<NlIcon name="arrow-right" size="sm" className="pill__go" />
      </a>
    )
  }
  const body = <span className={`pill pill--info pill--${tone}${weight ? ` pill--w${weight}` : ''}`} tabIndex={0}>{icon && <NlIcon name={icon} size="sm" />}{children}</span>
  return tip ? <NlTooltip content={tip}>{body}</NlTooltip> : body
}
