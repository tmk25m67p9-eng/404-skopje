import { MULTI, TOWN, hasPlace } from '../town'
import { STATIONS } from '../stations'

/** Each tool is its own page (apps/<id>/index.html, code in src/apps/), except "send a request", the letter page of the 404 site. */
const OWN_APPS = ['popravi', 'hartija', 'budzet', 'sovet', 'vesti', 'izvestaj'] as const
export type OwnApp = (typeof OWN_APPS)[number]

const HAS_DATA: Record<string, boolean> = {
  popravi: !!TOWN.reporting, hartija: !!TOWN.paperTrail, budzet: !!TOWN.budget, sovet: !!TOWN.council,
  prashaj: true, vesti: !!TOWN.notices?.length, izvestaj: !!TOWN.reportCard,
}

const isHidden = (id: string) => !!TOWN.hiddenApps?.some((h) => h === id)
export const hasApp = (id: string) => hasPlace() && !!HAS_DATA[id] && !isHidden(id)

/** Where a tool is opened, as seen from the 404 site's own page. Undefined when this town doesn't have it or has switched it off. */
export function appHref(id: string): string | undefined {
  if (!hasApp(id)) return undefined
  if (id === 'prashaj') return '#/prashaj'
  return `apps/${id}/${MULTI ? `?m=${TOWN.slug}` : ''}`
}

export const isStation = (id: string) => STATIONS.some((s) => s.slug === id)
