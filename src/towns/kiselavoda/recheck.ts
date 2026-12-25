import type { Recheck } from '../../town/types'

/**
 * Kisela Voda: only finding 8 has been looked at a second time (22 December 2026). The first reading was on 20 December 2026; the results below say "not re-checked"
 * and nothing else. A second look, from the live pages, is still to come.
 * No finding was marked fixed. Texts drafted, NOT approved.
 */
const none = { state: 'not' as const, note: { mk: 'Не е проверено втор пат; првото читање е од 20.12.2026.', en: 'Not checked a second time; the first reading was on 20 Dec 2026.' } }

const later = { state: 'not' as const, note: { mk: 'Не е проверено втор пат; првото читање е од 22.12.2026.', en: 'Not checked a second time; the first reading was on 22 Dec 2026.' } }

export const RECHECK: Recheck = {
  date: '2026-12-20',
  results: { 1: { state: 'fixed', note: { mk: 'Проверено на 24.12.2026: блокот повеќе го нема во кодот на насловната.', en: 'Checked on 24 Dec 2026: the block is gone from the home page’s code.' } }, 2: none, 3: none, 4: none, 5: none, 7: none, 8: { state: 'same', note: { mk: 'Проверено на 22.12.2026: записник пак не најдовме.', en: 'Checked on 22 Dec 2026: we still found no minutes.' } }, 9: none, 10: none, 11: none, 12: none, 13: later, 14: later, 15: later, 16: later, 27: later, 28: later, 29: later, 30: later, 31: later, 32: later, 33: later, 34: later },
}
