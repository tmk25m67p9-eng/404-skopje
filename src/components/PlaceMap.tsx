/** The outline of the city with its municipalities, each one a link. Every checked place looks the same: the map says
 *  nothing about how much was found. The list beside it holds the same links, the City's included. */
import { useT } from '../i18n'
import { PLACES } from '../town'
import type { AreaFacts } from '../town/types'


/** near: the place whose name the reader is pointing at in the list, lit on the map too; onNear reports the shape under the pointer. */
export function PlaceMap({ map, near, onNear }: { map: NonNullable<AreaFacts['map']>; near: string; onNear: (slug: string) => void }) {
  const t = useT()
  const shapes = map.shapes.map((s) => ({ ...s, place: PLACES.find((p) => p.slug === s.slug)! })).filter((s) => s.place)
  return (
    <figure className="ah-map">
      {/* one tab stop for each place is in the list already: the map is for the pointer and the finger */}
      <svg viewBox={`-10 -10 ${map.width + 20} ${map.height + 20}`} role="group" aria-label={t({ mk: 'Карта на општините', en: 'Map of the municipalities' })}>
        <path className="ah-map__rest" d={map.outline} />
        {shapes.map((s) => (
          <a key={s.slug} href={`#/${s.slug}`} tabIndex={-1} aria-label={t(s.place.name)} className={near === s.slug ? 'is-near' : undefined} onMouseEnter={() => onNear(s.slug)} onMouseLeave={() => onNear('')}>
            <title>{t(s.place.name)}</title>
            <path className={s.place.checked ? 'ah-map__place' : 'ah-map__place is-unchecked'} d={s.d} />
          </a>
        ))}
        {shapes.map((s) => <text key={s.slug} x={s.x} y={s.y}>{t(s.place.name)}</text>)}
      </svg>
      <figcaption>{PLACES.some((p) => !p.checked) && t({ mk: 'За сивото уште нема објавени наоди. ', en: 'Grey: no findings published yet. ' })}{t({ mk: 'Граници: ', en: 'Boundaries: ' })}<a className="intext" href="https://www.geoboundaries.org" target="_blank" rel="noreferrer">geoBoundaries</a>, <a className="intext" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a></figcaption>
    </figure>
  )
}
