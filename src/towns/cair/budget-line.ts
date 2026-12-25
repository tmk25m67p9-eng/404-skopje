import type { BudgetLine } from '../../town/types'
import { BUDGET_PDF } from './budget'

/**
 * A backup for the top of the home page of the list of places (scripts/home-examples.mjs): programme V1, page 40 of the PDF (29 as printed),
 * column „Вкупни расходи“. Read by eye from the page on 23 Dec 2026; the parts add up to it, and finding 53 gives the same sum. None of the 42
 * pages has any text, so a search for any word finds nothing. It stands on finding 22. Whether the budget was changed later was not checked.
 */
export const LINE: BudgetLine = {
  file: BUDGET_PDF, year: 2026,
  item: 'Детски градинки', itemEn: 'kindergartens', amount: 209719316, results: 0,
  lead: { mk: 'Чаир го објави буџетот за 2026 година. Парите за градинките се внатре, но пребарувањето не ги наоѓа.', en: 'Čair published its budget for 2026. The money for kindergartens is in it, but search cannot find it.' },
  source: { mk: 'Буџет на Чаир за 2026, донесен на 25 декември 2025, стр. 40 од датотеката.', en: 'Budget of Čair for 2026, adopted on 25 December 2025, page 40 of the file.' },
}
