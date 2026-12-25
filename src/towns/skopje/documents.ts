import type { DocInfo } from '../../town/types'

/**
 * Documents of the City of Skopje looked at on 18 Dec 2026 (piece 12a). None has a readable copy here: the unattended runs do not make readable
 * copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the count
 * of pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на Градот.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the City’s site.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'budget2026', title: { mk: "Буџет за 2026", en: "Budget for 2026" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'budget2025', title: { mk: "Буџет за 2025", en: "Budget for 2025" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'reb1', title: { mk: "Изменување на буџетот за 2026 (март 2026)", en: "Amendment to the 2026 budget (March 2026)" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'reb2', title: { mk: 'Изменување на буџетот за 2026 (31.08.2026)', en: 'Amendment to the 2026 budget (31 Aug 2026)' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'reb3', title: { mk: "Изменување на буџетот за 2026 (05.11.2026)", en: "Amendment to the 2026 budget (5 Nov 2026)" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'annual2025', title: { mk: "Годишна сметка за 2025", en: "Annual account for 2025" }, publish: false, kind: { mk: "Годишна сметка", en: 'Annual account' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = { budget2026: 'money', budget2025: 'money', reb1: 'money', reb2: 'money', reb3: 'money', annual2025: 'money' }
