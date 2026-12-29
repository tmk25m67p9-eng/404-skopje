import { useEffect, useRef, useState } from 'react'
import { longDate, useLang, useT } from '../i18n'
import { AREA, MODE, MULTI, PLACE, PLACES, TOWN } from '../town'
import { NlIcon } from '../ui/nl'
import { sorted } from './placeList'

/**
 * Every place, each with “findings published” and the date they describe, or “no findings published yet”. Nothing about how much was found:
 * places checked to a different depth must not read as a ranking.
 */
function PlaceList({ onPick }: { onPick?: () => void }) {
  const t = useT()
  const { lang } = useLang()
  return (
    <ul className="sm-places">
      {sorted(PLACES, lang).map((p) => (
        <li key={p.slug}>
          <a href={`#/${p.slug}`} aria-current={p.slug === PLACE?.slug ? 'true' : undefined} onClick={onPick}>
            <span className="sm-places__name">{t(p.name)}</span>
            <span className={`sm-places__state${p.checked ? ' is-checked' : ''}`}>
              {p.checked
                ? t({ mk: `Објавени наоди, состојба на ${longDate(p.checked, lang)}`, en: `Findings published, as of ${longDate(p.checked, lang)}` })
                : t({ mk: 'Уште нема објавени наоди', en: 'No findings published yet' })}
            </span>
            <NlIcon name="arrow-right" size="md" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** On the area's home page the band comes only after the list of places has been passed: above it, the button at the top and the list itself do the same. */
function usePastList(on: boolean) {
  const [past, setPast] = useState(false)
  useEffect(() => {
    if (!on) return
    const look = () => {
      const list = document.getElementById('places-h')?.closest('section'), header = document.querySelector('.sm-header')
      setPast(!!list && !!header && list.getBoundingClientRect().bottom < header.getBoundingClientRect().bottom)
    }
    look()
    window.addEventListener('scroll', look, { passive: true })
    window.addEventListener('resize', look)
    return () => { window.removeEventListener('scroll', look); window.removeEventListener('resize', look) }
  }, [on])
  return on && past
}

/** The band under the header: which place is open, and the way to another one. Only where there are several places. */
export function PlaceBar({ route }: { route: string }) {
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  // biome-ignore lint/correctness/useExhaustiveDependencies: the dependency is there to run this again on every change of page
  useEffect(() => { setOpen(false) }, [route])
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  const home = MODE === 'area' && route === ''
  const past = usePastList(MULTI && home)
  // an open list keeps the band: it is part of it
  if (!MULTI || (home && !past && !open)) return null
  return (
    <nav className={`sm-placebar${MODE === 'area' ? ' sm-placebar--area' : ''}${home ? ' sm-placebar--over' : ''}`} aria-label={t(AREA.choose)}>
      <div className="k-container sm-placebar__in">
        {MODE !== 'area' && <a className="sm-placebar__name" href="#/">{t(TOWN.fullName)}</a>}
        <button type="button" className="sm-btn sm-btn--line" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          {/* beside a name, a phone has room for the verb only; screen readers still hear both words */}
          <span>{MODE === 'area' ? t(AREA.choose) : <>{t({ mk: 'Сменете', en: 'Change' })} <span className="sm-placebar__long">{t({ mk: 'општина', en: 'municipality' })}</span></>}</span> <NlIcon name="chevron-down" size="md" />
        </button>
      </div>
      <dialog ref={ref} className="sm-search" aria-labelledby="sm-places-h" onClose={() => setOpen(false)}>
        <div className="sm-search__in">
          <div className="sm-search__top">
            <h2 id="sm-places-h">{t(AREA.choose)}</h2>
            <button type="button" className="sm-btn sm-btn--blue sm-btn--icon" onClick={() => setOpen(false)} aria-label={t({ mk: 'Затворете', en: 'Close' })}><NlIcon name="x" size="md" /></button>
          </div>
          <PlaceList onPick={() => setOpen(false)} />
          <p><a href="#/" data-area onClick={() => setOpen(false)}>{t({ mk: `404 ${AREA.name.mk}: почетна`, en: `404 ${AREA.name.en}: home` })} <span aria-hidden="true">→</span></a></p>
        </div>
      </dialog>
    </nav>
  )
}
