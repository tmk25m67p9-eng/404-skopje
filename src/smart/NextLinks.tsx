import { useT, type T } from '../i18n'

/** Where to go from here: large linked titles with one line each. */
export function NextLinks({ links }: { links: { href: string; label: T; text: T }[] }) {
  const t = useT()
  return (
    <ul className="sm-next">
      {links.map((l) => <li key={l.href}><a href={l.href}><span><strong>{t(l.label)}</strong><small>{t(l.text)}</small></span><span aria-hidden="true">→</span></a></li>)}
    </ul>
  )
}
