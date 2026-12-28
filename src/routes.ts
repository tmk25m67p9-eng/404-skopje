import type { ReactElement } from 'react'
import { METHOD_PREVIEW, MethodRoute } from './method/preview'
import { AreaHome } from './pages/AreaHome'
import { Unchecked } from './pages/Unchecked'
import { Home } from './pages/Home'
import { Accessibility } from './pages/Accessibility'
import { Privacy } from './pages/Privacy'
import { InYourTown } from './pages/InYourTown'
import { Data } from './pages/Data'
import { Contracts } from './pages/Contracts'
import { Legibility } from './pages/Legibility'
import { BigMoney } from './pages/BigMoney'
import { Promises } from './pages/Promises'
import { Callouts } from './pages/Callouts'
import { Schools } from './pages/Schools'
import { Documents } from './pages/Documents'
import { DocumentsHub } from './pages/DocumentsHub'
import { Sessions } from './pages/Sessions'
import { Missing } from './pages/Missing'
import { LawOverall } from './pages/LawOverall'
import { LAW_PAGE } from './accessOverall'
import { Late } from './pages/Late'
import { Obligations } from './pages/Obligations'
import { Playbook } from './pages/Playbook'
import { Kit } from './pages/Kit'
import { Templates } from './pages/Templates'
import { About } from './pages/About'
import { Method } from './pages/Method'
import { Changes } from './pages/Changes'
import { OpenSource } from './pages/OpenSource'
import { Record } from './pages/Record'
import { S5Ask } from './pages/S5Ask'
import { HowItCouldBe } from './pages/HowItCouldBe'
import { ToolPage } from './pages/ToolPage'
import { appOf } from './apps/links'
import { FACTS, MODE, TOWN, hasPlace } from './town'

/** Pages about the project. With several places they open both inside the open place and without one; a single town shows them as its own. */
const ABOUT_PAGES: Record<string, () => ReactElement> = {
  pristapnost: Accessibility,
  privatnost: Privacy,
  'za-proektot': About,
  'za-proektot/metod': Method,
  'za-proektot/promeni': Changes,
  'za-proektot/podatoci': Data,
  'za-proektot/vo-vashiot-grad': InYourTown,
  'za-proektot/vo-vashiot-grad/komplet': Kit,
  'za-proektot/vo-vashiot-grad/prirachnik': Playbook,
  'za-proektot/vo-vashiot-grad/obrasci': Templates,
  'za-proektot/otvoren-kod': OpenSource,
}
/** A town's own pages. Each is there only when the town has the data it shows. */
const townPages = (): Record<string, () => ReactElement> => ({
  '': Home,
  'kako-moze': HowItCouldBe,
  ...(TOWN.legibility ? { 'dokumenti/citlivost': Legibility } : {}),
  ...(TOWN.contractsAll ? { 'dokumenti/pari': BigMoney } : {}),
  ...(TOWN.duties || TOWN.promises || TOWN.schools ? { obvrski: Obligations } : {}),
  ...(TOWN.duties ? { 'obvrski/zakon': Missing } : {}),
  ...(TOWN.promises ? { 'obvrski/vetuvanja': Promises } : {}),
  ...(TOWN.callouts && (TOWN.callouts.late.length || TOWN.callouts.notices) ? { 'obvrski/docni': Late } : {}),
  ...(TOWN.callouts ? { 'dokumenti/linkovi': Callouts } : {}),
  ...(TOWN.schools ? { 'obvrski/ucilishta': Schools } : {}),
  dokumenti: DocumentsHub,
  'dokumenti/izdanija': Documents,
  'dokumenti/sednici': Sessions,
  ...(TOWN.contracts ? { 'dokumenti/pari/veb': Contracts } : {}),
  naodi: TOWN.findings ? Record : Unchecked, // a draft has no findings yet: links to them must still lead somewhere
  prashaj: S5Ask,
})
/** The page of each address, for the place that is open. */
const PAGES: Record<string, () => ReactElement> = {
  ...ABOUT_PAGES,
  ...(METHOD_PREVIEW ? { metod: MethodRoute } : {}),
  ...(MODE === 'area' ? { '': AreaHome, ...(FACTS?.access ? { [LAW_PAGE]: LawOverall } : {}) } : MODE === 'unchecked' ? { '': Unchecked } : townPages()),
}
/** The page of an address. A tool draws all of its own screens, so going from one to another keeps the page. */
export const pageOf = (route: string): (() => ReactElement) | undefined => PAGES[route] ?? (hasPlace() && appOf(route) ? ToolPage : undefined)
