import type { Changes } from '../../town/types'

/**
 * What changed in the City of Skopje's findings, newest first. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [], method: [
    { date: '2026-12-25', text: { mk: 'Кај 4 наоди е додадено што тие не значат или што не е проверено.', en: '4 findings now say what they do not mean, or what was not checked.' }, findings: [3, 4, 15, 16] },
    { date: '2026-12-24', text: { mk: 'Наод 4 сега кажува и колку договори порталот ги означува како раскинати.', en: 'Finding 4 now also says how many contracts the portal marks as terminated.' }, findings: [4] },
  ] }
