import { useId, type ReactNode } from 'react'
import { NlIcon } from '../ui/nl'
import './box.css'

/**
 * One titled box, used for every block of a finding's page: the same frame, the same heading, the same icon in the same
 * circle. Only the tint differs: the record at the end is grey ("quiet"), and the first box takes the colour of the
 * finding's importance: "Why it matters" red for Substantial ("w1"), "What we found" yellow for Important ("w2").
 */
export function Box({ icon, title, tone, children }: { icon: string; title: ReactNode; tone?: 'w1' | 'w2' | 'quiet'; children: ReactNode }) {
  const id = useId()
  return (
    <section className={`bx${tone ? ` bx--${tone}` : ''}`} aria-labelledby={id}>
      <h2 className="bx__h" id={id}><span className="bx__ico" aria-hidden="true"><NlIcon name={icon} size="lg" /></span><span>{title}</span></h2>
      {children}
    </section>
  )
}
