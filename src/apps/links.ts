import { TOWN, hasPlace } from '../town'
import { linkHref } from '../place'
import { STATIONS } from '../stations'

/** Each tool is a page of the open place, #/kako-moze/<id> (src/pages/ToolPage.tsx, code in src/apps/), except "send a request", the letter page. */
const OWN_APPS = ['popravi', 'hartija', 'budzet', 'sovet', 'vesti', 'izvestaj'] as const
export type OwnApp = (typeof OWN_APPS)[number]

const HAS_DATA: Record<string, boolean> = {
  popravi: !!TOWN.reporting, hartija: !!TOWN.paperTrail, budzet: !!TOWN.budget, sovet: !!TOWN.council,
  prashaj: true, vesti: !!TOWN.notices?.length, izvestaj: !!TOWN.reportCard,
}

const isHidden = (id: string) => !!TOWN.hiddenApps?.some((h) => h === id)
export const hasApp = (id: string) => hasPlace() && !!HAS_DATA[id] && !isHidden(id)

/** Where a tool is opened. Undefined when this town doesn't have it or has switched it off. */
export function appHref(id: string): string | undefined {
  if (!hasApp(id)) return undefined
  return id === 'prashaj' ? '#/prashaj' : `#/kako-moze/${id}`
}

/** One screen of a tool, with the open place's name: #/karpos/kako-moze/popravi/prijava?id=1041 */
export const screen = (app: OwnApp, view: string, id?: string) => linkHref(`#/kako-moze/${app}/${view}${id ? `?id=${id}` : ''}`)

/** The tool a page belongs to: 'kako-moze/budzet/iznos' is a screen of 'budzet'. */
export const appOf = (route: string): OwnApp | undefined => OWN_APPS.find((id) => route === `kako-moze/${id}` || route.startsWith(`kako-moze/${id}/`))

export const isStation = (id: string) => STATIONS.some((s) => s.slug === id)
