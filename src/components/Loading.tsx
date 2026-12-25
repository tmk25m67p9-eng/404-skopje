import { PageHead } from './ui'
import { useT, type T } from '../i18n'

/** While a page's data is on the way: the page's own heading straight away, and a wait that a screen reader hears. */
export function Loading({ trail, title }: { trail: { href?: string; label: T }[]; title: T }) {
  const t = useT()
  return (
    <div className="k-container page" aria-busy="true">
      <PageHead trail={trail} title={title} />
      <p role="status">{t({ mk: 'Се вчитува…', en: 'Loading…' })}</p>
    </div>
  )
}
