import { useState, type ReactNode } from 'react'

/** A section that stays closed until asked for: the heading says what is inside, and how much. An address that names it opens it. */
export function Fold({ title, count, children, id, open: start }: { title: ReactNode; count?: number; children: ReactNode; id?: string; open?: boolean }) {
  const [open] = useState(() => start || (!!id && window.location.hash.split('#')[2] === id))
  return (
    <details className="fold" id={id} open={open || undefined}>
      <summary><h2>{title}{count !== undefined && <span className="fold__n"> {count}</span>}</h2></summary>
      <div className="fold__body">{children}</div>
    </details>
  )
}
