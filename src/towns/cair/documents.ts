import type { DocInfo } from '../../town/types'

/**
 * Documents of Čair looked at on 22 Dec 2026. None has a readable copy on the site. Each entry only says what it is; the count of pages with
 * text is on the legibility page. The machine reading of the 2026 budget stays out of the project: it has errors and was not corrected.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'budzet-2026', title: { mk: 'Буџет на Општина Чаир за 2026', en: 'Budget of the Municipality of Čair for 2026' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'zavrsna-smetka-2023', title: { mk: 'Завршна сметка за 2023', en: 'Final account for 2023' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'kvartalen-4-2023', title: { mk: 'Квартален извештај, четврти квартал 2023', en: 'Quarterly report, fourth quarter 2023' }, publish: false, kind: { mk: 'Квартален извештај', en: 'Quarterly report' }, hold: HOLD },
  { slug: 'glasnik-14-2026', title: { mk: 'Службен гласник бр. 14 од 2026', en: 'Official gazette no. 14 of 2026' }, publish: false, kind: { mk: 'Службен гласник', en: 'Official gazette' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'zavrsna-smetka-2023': 'money', 'kvartalen-4-2023': 'money', 'glasnik-14-2026': 'decisions',
}
