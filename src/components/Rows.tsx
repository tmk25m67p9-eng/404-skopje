import type { ReactNode } from 'react'
import { useT, type T } from '../i18n'

/** A plain list of places to go: a linked title, at most one line under it, a count at the side. */
export function Rows({ items }: { items: { href: string; title: ReactNode | T; text?: T; meta?: T }[] }) {
  const t = useT()
  const show = (x: ReactNode | T) => (x && typeof x === 'object' && 'mk' in (x as object) ? t(x as T) : (x as ReactNode))
  return (
    <ul className="rowlist">
      {items.map((i) => (
        <li key={i.href}>
          <div><a href={i.href}>{show(i.title)}</a>{i.text && <p>{t(i.text)}</p>}</div>
          {i.meta && <span>{t(i.meta)}</span>}
        </li>
      ))}
    </ul>
  )
}
