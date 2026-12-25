import type { BudgetLine } from '../../town/types'

/**
 * A backup for the top of the home page of the list of places (scripts/home-examples.mjs): programme V1, page 71 of the PDF, column „Вкупно“.
 * Taken on 23 Dec 2026 from the machine-read copy (public/towns/centar/documents/budzet-2026), not from the page by eye: the same sum is read on
 * pages 18 and 71, and its parts add up to it (12,060,000 + 44,645,000 + 198,000,000). None of the 78 pages has any text, so a search for any
 * word finds nothing. It stands on finding 1. The budget was changed later in 2026 (see budget.ts), so the page says so.
 */
export const LINE: BudgetLine = {
  file: 'https://www.centar.gov.mk/sites/default/files/medika/doc/budet-na-opshtina-centar-skopje-2026-godina.pdf',
  item: 'Детски градинки', itemEn: 'kindergartens', year: 2026, amount: 254705000, results: 0,
  lead: { mk: 'Центар го објави буџетот за 2026 година. Парите за градинките се внатре, но пребарувањето не ги наоѓа.', en: 'Centar published its budget for 2026. The money for kindergartens is in it, but search cannot find it.' },
  source: { mk: 'Буџет на Центар за 2026, донесен на 24 декември 2025, стр. 71 од датотеката. Подоцна е менуван.', en: 'Budget of Centar for 2026, adopted on 24 December 2025, page 71 of the file. It was changed later.' },
}
