import { useEffect, useState } from 'react'
import type { T } from './i18n'
import { splitHash } from './place'
import { appOf } from './apps/links'

/**
 * Two kinds of page, each with its own look so a reader always knows which they are on:
 *   findings   what is wrong, with sources (evidence)
 *   tools      the prototype tools a reader can open. Not official services. Every one says the same: "prototype tool".
 *              Since 3 Dec 2026 these are only the pages under kako-moze/ (src/apps/): the letter tool, the readable documents and the sessions are real.
 * Other pages (about the project, copying it for another town) have none. The route (the part after #/) decides.
 */
export type Kind = 'findings' | 'tools'

const ROUTES: Record<Kind, string[]> = {
  findings: ['teme', 'naodi', 'institucii', 'problemi', 'dokumenti/linkovi', 'dokumenti/pari', 'dokumenti/pari/veb', 'obvrski', 'obvrski/zakon', 'obvrski/vetuvanja', 'obvrski/docni', 'obvrski/ucilishta'],
  tools: [],
}

const TOOL: T = { mk: 'Алатка прототип', en: 'Prototype tool' }
export const KIND: Record<Kind, { icon: string; badge: T; chip: T }> = {
  findings: { icon: 'search', badge: { mk: 'Наоди', en: 'Findings' }, chip: { mk: 'Наод', en: 'Finding' } },
  tools: { icon: 'wrench', badge: TOOL, chip: TOOL },
}

const routeOf = (hash: string) => splitHash(hash).page
function kindOfRoute(route: string): Kind | null {
  return appOf(route) ? 'tools' : (Object.keys(ROUTES) as Kind[]).find((k) => ROUTES[k].includes(route)) ?? null
}
export const kindOfHref = (href: string): Kind | null => (href.startsWith('#/') ? kindOfRoute(routeOf(href)) : null)

export function useKind(): Kind | null {
  const read = () => kindOfRoute(routeOf(window.location.hash))
  const [k, setK] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setK(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return k
}
