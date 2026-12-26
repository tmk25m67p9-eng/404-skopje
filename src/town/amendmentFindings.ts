import type { T } from '../i18n'
import type { Town } from './types'

/** One finding about a changed contract value, made from the portal's amendment notices (src/towns/<town>/amendment-findings.json).
 *  The rule: rated Important; a correction of an amount published by mistake is Small. */
type AmendmentFinding = { id: number; mk: string; en: string; headline: T; weight: number; record: boolean; href: string; source: T; limits: T; fixes: T }

/** Findings whose portal record was opened a second time on 25 December 2026 (their source line says so); the place's own site was not searched again. */
const readAgain = (first: T): T => ({
  mk: `${first.mk.replace('; прочитан еднаш.', '.')} Записот на порталот е прочитан повторно на 25 декември 2026; сајтот на институцијата не е пребаран повторно.`,
  en: `${first.en.replace('; read once.', '.')} The portal record was read again on 25 December 2026; the institution’s own site was not searched again.`,
})

export function addAmendmentFindings(town: Town, list: AmendmentFinding[], readNote: T = { mk: 'Додаден на 20 декември 2026 од порталот; прочитан еднаш.', en: 'Added on 20 December 2026 from the portal; read once.' }) {
  const f = town.findings
  if (!f || !list.length) return
  const vat = (l: T): T => ({ mk: `${l.mk} Износите се со вклучен ДДВ, како што пишува во известувањето.`, en: `${l.en} The amounts include VAT, as the notice says.` })
  const byId = <V,>(value: (a: AmendmentFinding) => V): Record<number, V> => Object.fromEntries(list.map((a) => [a.id, value(a)]))
  town.findings = {
    ...f,
    areas: { ...f.areas, ...byId(() => 'E') },
    groups: [...f.groups, {
      id: 'amendments', title: { mk: 'Измени на договори', en: 'Contract amendments' },
      items: list.map((a) => ({ id: a.id, station: 'budzet' as const, kind: a.record ? 'record' as const : 'gap' as const, what: { mk: a.mk, en: a.en }, source: a.source, href: a.href })),
    }],
  }
  town.classification = { ...town.classification, ...byId((): [ 'money', 'not-found' ] => ['money', 'not-found']) }
  town.headlines = { ...town.headlines, ...byId((a) => a.headline) }
  town.priority = { ...town.priority, ...byId((a) => a.weight as 1 | 2 | 3) }
  town.certainty = { ...town.certainty, ...byId(() => 95) }
  town.limits = { ...town.limits, ...byId((a) => vat(a.limits)) }
  town.fixes = { ...town.fixes, ...byId((a) => a.fixes) }
  // read from the portal once, after the place's second look: said as it is, unless the place's own recheck.ts has a later result
  if (town.recheck) town.recheck = { ...town.recheck, results: { ...byId((a) => ({ state: 'not' as const, note: a.source.en.includes('25 Dec 2026') ? readAgain(readNote) : readNote })), ...town.recheck.results } }
}
