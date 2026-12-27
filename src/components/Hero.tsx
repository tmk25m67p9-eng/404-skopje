/**
 * The top of the two front pages (a place's home page, and the home page of the list of places), in three templates:
 *   tiles  the headline with a row of tiles under it; the photograph, where there is one, is one of the tiles
 *   photo  the headline with the photograph on the right (under the text on a phone)
 *   plain  the headline alone
 * A place may ask for one: `hero` in its town file. Without that it asks for tiles.
 * What is missing is fallen back from, in that order: tiles with nothing to put in them become photo; photo without a photograph becomes plain.
 * The photograph is the place's photo.json. Without that file, or if its file cannot be loaded, there is none.
 * To look at a template, add ?hero=tiles, ?hero=photo or ?hero=plain before the "#" of an address. The pages have no switch for it.
 */
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { useT, type T } from '../i18n'
import { NlIcon } from '../ui/nl'
import { TOWN } from '../town'
import { Photo } from '../smart/Photo'
import type { HeroKind, TownPhoto } from '../town/types'

const KINDS: HeroKind[] = ['tiles', 'photo', 'plain']
const isKind = (v: unknown): v is HeroKind => KINDS.includes(v as HeroKind)
const asked = new URLSearchParams(window.location.search).get('hero')

/** Which template a page gets, from what it asks for and what there is to show. */
export function useHero(setting: HeroKind | undefined, hasTiles: boolean) {
  const [lost, setLost] = useState(false)
  const photo = lost ? undefined : TOWN.photo
  const wanted: HeroKind = isKind(asked) ? asked : isKind(setting) ? setting : 'tiles'
  const kind: HeroKind = wanted === 'tiles' && hasTiles ? 'tiles' : wanted !== 'plain' && photo ? 'photo' : 'plain'
  return { kind, photo, photoLost: () => setLost(true) }
}

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

type Props = {
  kind: HeroKind; photo?: TownPhoto; photoLost: () => void
  title: string; lead: string
  /** The button under the headline, to a part further down. With tiles, the first tile does this. */
  jump: { label: T; to: string }
  tiles: ReactElement[]; tilesLabel: T
  /** The tiles sit in a grid, all in view, with the photograph last; nothing slides (a place's home page). Without it they slide, the photograph second. */
  fit?: boolean
}

export function Hero({ kind, photo, photoLost, title, lead, jump, tiles, tilesLabel, fit }: Props) {
  const t = useT()
  const intro = (
    <div>
      <h1>{title}</h1>
      <p className="home__lead">{lead}</p>
      {kind !== 'tiles' && <p><button type="button" className="sm-btn sm-btn--blue" onClick={() => scrollToId(jump.to)}>{t(jump.label)} <span aria-hidden="true">↓</span></button></p>}
    </div>
  )
  if (kind === 'tiles') {
    const [first, ...rest] = tiles
    return (
      <section className="home__intro home__intro--tiles">
        <div className="k-container home__hero">{intro}</div>
        <Scroller label={tilesLabel} fit={fit}>
          {first}
          {!fit && photo && <li key="photo" className="sm-slide sm-slide--photo"><Photo photo={photo} eager onError={photoLost} /></li>}
          {rest}
          {fit && photo && <li key="photo" className="sm-slide sm-slide--photo"><Photo photo={photo} eager onError={photoLost} /></li>}
        </Scroller>
      </section>
    )
  }
  return (
    <section className="home__intro">
      <div className={`k-container home__hero${kind === 'photo' ? ' home__hero--photo' : ''}`}>
        {intro}
        {kind === 'photo' && photo && <figure className="home__photo"><Photo photo={photo} eager onError={photoLost} /></figure>}
      </div>
    </section>
  )
}

/** A row of tiles that slides sideways: by finger, trackpad or keyboard, with two arrow buttons: under the tiles, or beside `head` when there is one. Nothing moves by itself. */
export function Scroller({ label, fit, head, children }: { label: T; fit?: boolean; head?: ReactNode; children: ReactNode }) {
  const t = useT()
  const ref = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    on()
    el.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  const move = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  // no arrows where every tile already fits
  const arrows = !fit && !(edge.start && edge.end) && <>
    <button type="button" className="sm-btn sm-btn--blue sm-btn--icon" onClick={() => move(-1)} disabled={edge.start} aria-label={t({ mk: 'Претходно', en: 'Previous' })}><NlIcon name="arrow-left" size="md" /></button>
    <button type="button" className="sm-btn sm-btn--blue sm-btn--icon" onClick={() => move(1)} disabled={edge.end} aria-label={t({ mk: 'Следно', en: 'Next' })}><NlIcon name="arrow-right" size="md" /></button>
  </>
  return (
    <div className={`sm-scroller${fit ? ' sm-scroller--fit' : ''}`}>
      {head && <div className="k-container sm-scroller__head"><div>{head}</div>{arrows && <div className="sm-scroller__nav">{arrows}</div>}</div>}
      <ul ref={ref} tabIndex={fit ? undefined : 0} aria-label={t(label)}>{children}</ul>
      {!head && arrows && <div className="k-container sm-scroller__nav">{arrows}</div>}
    </div>
  )
}
