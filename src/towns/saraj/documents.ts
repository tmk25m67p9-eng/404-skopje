import type { DocInfo } from '../../town/types'

/**
 * Documents of Saraj looked at on 18 Dec 2026 (piece 10a). None has a readable copy here: the unattended runs do not make readable
 * copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the count
 * of pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'budzet-2024', title: { mk: 'Буџет на Општина Сарај за 2024', en: 'Budget of the Municipality of Saraj for 2024' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'zavrsna-smetka-2024', title: { mk: 'Завршна сметка на Општина Сарај за 2024', en: 'Final account of the Municipality of Saraj for 2024' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'predlog-budzet-2026', title: { mk: 'Предлог-буџет на Општина Сарај за 2026', en: 'Draft budget of the Municipality of Saraj for 2026' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'gragjanski-budzet-2024', title: { mk: 'Граѓански буџет за 2024', en: 'Citizens’ budget for 2024' }, publish: false, kind: { mk: 'Граѓански буџет', en: 'Citizens’ budget' }, hold: HOLD },
  { slug: 'statut-2016', title: { mk: 'Статут на Општина Сарај (2016)', en: 'Statute of the Municipality of Saraj (2016)' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2024': 'money', 'zavrsna-smetka-2024': 'money', 'predlog-budzet-2026': 'money', 'gragjanski-budzet-2024': 'money', 'statut-2016': 'decisions',
}
