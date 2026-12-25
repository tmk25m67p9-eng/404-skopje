import type { BudgetLine } from '../../town/types'

/**
 * The one line of the budget shown on the first card of the home page of the list of places (examples.json): programme J5, page 29 of the PDF (16 as
 * printed), column „Вкупни расходи“. Read by eye from the page on 23 and 24 Dec 2026; the file online on 24 Dec is the one saved on 20 Dec 2026.
 * Its 66 pages are scanned pictures with no text, so a search for any word or number, in any alphabet, finds nothing. It stands on finding 1. The budget was changed later in 2026 (see budget.ts), so the page says so:
 * the amendment of 5 Nov 2026 (page 23 of its file, read by eye on 24 Dec 2026) prints 940,000,000 for the same programme, before and after it.
 */
export const LINE: BudgetLine = {
  file: 'https://skopje.gov.mk/media/11802/budzet-2026-g.pdf',
  item: 'Јавен локален превоз на патници', itemEn: 'local public transport', year: 2026, amount: 920000000, results: 0,
  lead: { mk: 'Град Скопје го објави буџетот за 2026 година. Парите за јавниот превоз се внатре, но пребарувањето не ги наоѓа.', en: 'The City of Skopje published its budget for 2026. The money for public transport is in it, but search cannot find it.' },
  source: { mk: 'Буџет на Град Скопје за 2026, донесен на 25 декември 2025, стр. 29 од датотеката. Подоцна е менуван: сега се 940.000.000 денари.', en: 'Budget of the City of Skopje for 2026, adopted on 25 December 2025, page 29 of the file. It was changed later: the amount is now 940,000,000 denars.' },
}
