import type { BudgetLine } from '../../town/types'

/**
 * The last backup for the top of the home page of the list of places (last because Latin letters do find the words): sub-programme V10, page 35 of the PDF, column
 * „Вкупни расходи“, in the file adopted on 30 Dec 2025, as the municipality's site gave it on 21 Dec 2026. The file stores the words as
 * "DETSKI GRADINKI" (codes of an old font), so a search for them in Cyrillic finds nothing on any of its 39 pages. It stands on finding 12.
 * The budget was changed on 22 May and 10 Sep 2026 (see budget.ts), so the page says so.
 */
export const LINE: BudgetLine = {
  file: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/02/budzet-2026.pdf',
  item: 'Детски градинки', itemEn: 'kindergartens', year: 2026, amount: 271742872, results: 0,
  lead: { mk: 'Кисела Вода го објави буџетот за 2026 година. Парите за градинките се внатре, но пребарувањето не ги наоѓа.', en: 'Kisela Voda published its budget for 2026. The money for kindergartens is in it, but search cannot find it.' },
  source: { mk: 'Буџет на Кисела Вода за 2026, донесен на 30 декември 2025, стр. 35 од датотеката. Подоцна е менуван.', en: 'Budget of Kisela Voda for 2026, adopted on 30 December 2025, page 35 of the file. It was changed later.' },
}
