import type { T } from './i18n'
import { TOWN } from './town'

/** The bodies a resident deals with. Data lives in the town file (src/towns/<town>/agencies.ts); the rules live here. */
export type Mark = 'V' | 'S' | 'U'
export type Agency = {
  id: string
  /** local: has its own website that was checked. state: a national institution serving the town (open-data status only). */
  kind: 'local' | 'state'
  name: T
  role: T
  icon: string
  /** 'schools': an education body; findings about "of the ten schools" belong to these, findings about "every site" do not. */
  group?: 'schools'
  site?: string
  /** A finding belongs to this body when its text matches. First match wins; the first listed body is the default. */
  match?: RegExp
  /** A finding that names several such bodies belongs to each of them (e.g. schools named in quotation marks). */
  many?: boolean
  available?: { text: T; mark: Mark }[]
  missing?: { text: T; mark: Mark }[]
  regular?: { text: T; mark: Mark }[]
}

export const MARK_LABEL: Record<Mark, T> = {
  V: { mk: 'Проверено во извор', en: 'Verified at the source' },
  S: { mk: 'Од сајтот на самата институција', en: 'From the body’s own page' },
  U: { mk: 'Не е проверено', en: 'Not verified' },
}

const ALL = /every site/i
const ALL_SCHOOLS = /of the ten (primary )?schools|од десетте (основни )?училишта/i
/** The bodies the site shows. National institutions (kind 'state') are left out unless the town file sets showStateBodies: true; every page, link, count and export reads this one list. */
export const agencies = (): Agency[] => (TOWN.agencies ?? []).filter((a) => a.kind !== 'state' || TOWN.showStateBodies === true)

/** The bodies of finding `n`: the list set in the town data, or else what its wording says. */
export function institutionsFor(n: number, text: string): string[] {
  const set = TOWN.institutions?.[n]
  return set ? agencies().map((a) => a.id).filter((id) => set.includes(id)) : agenciesOf(text)
}

/** Which local bodies a finding belongs to. Wording about "every site" belongs to all of them. */
function agenciesOf(text: string): string[] {
  const list = agencies()
  if (!list.length) return []
  if (ALL_SCHOOLS.test(text)) return list.filter((a) => a.group === 'schools').map((a) => a.id)
  if (ALL.test(text)) return list.filter((a) => a.kind === 'local' && a.group !== 'schools').map((a) => a.id)
  const hit = list.find((a) => a.match && a.match.test(text))
  if (hit?.many) return list.filter((a) => a.many && a.match!.test(text)).map((a) => a.id)
  return [hit ? hit.id : list[0].id]
}
