import { useT } from '../i18n'
import { KIND } from '../kinds'
import { prototypes } from '../tools'
import { Art } from '../smart/Art'

const artOf = (href: string) => href.match(/^apps\/([a-z]+)\//)?.[1] ?? href.match(/^#\/([a-z]+)/)?.[1] ?? 'popravi'

/** Every tool as a card. The prototypes carry the label “prototype tool”: not official services. */
export function ToolList({ level: H = 'h2', limit }: { level?: 'h2' | 'h3'; limit?: number }) {
  const t = useT()
  return (
    <ul className="sm-toolgrid">
      {prototypes().slice(0, limit).map((x) => {
        const out = /^https?:/.test(x.href)
        return (
          <li key={x.id} className="sm-tool">
            {x.href.startsWith('apps/') && <p className="kindchip kindchip--tools">{t(KIND.tools.chip)}</p>}
            {/* the one link, on the title; its click area is stretched over the whole card (smart.css) */}
            <H><a className="sm-tool__link" href={x.href} {...(out ? { target: '_blank', rel: 'noreferrer' } : {})}>{t(x.title)}</a></H>
            <p>{t(x.text)}</p>
            <Art id={artOf(x.href)} />
          </li>
        )
      })}
    </ul>
  )
}
