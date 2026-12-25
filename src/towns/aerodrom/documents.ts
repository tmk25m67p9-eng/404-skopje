import type { DocInfo } from '../../town/types'

/**
 * Documents of Aerodrom that were counted on 18 Dec 2026 (piece 5a). None of them has a readable copy here: the unattended runs do not make
 * readable copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the
 * count of pages readable in Cyrillic is on the legibility page. Their text was not read for names of private people, so nothing of it is shown.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'budzet-2026-tabeli', title: { mk: 'Буџет на Општина Аеродром за 2026: табели', en: 'Budget of the Municipality of Aerodrom for 2026: tables' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'prv-rebalans-2026', title: { mk: 'Прв ребаланс 2026: посебен дел', en: 'First revision 2026: special part' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'predlog-budzet-2027', title: { mk: 'Предлог-буџет за 2027', en: 'Draft budget for 2027' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'godisna-smetka-2025', title: { mk: 'Годишна сметка за 2025 (18 датотеки)', en: 'Annual account for 2025 (18 files)' }, publish: false, kind: { mk: 'Годишна сметка', en: 'Annual account' }, hold: HOLD },
  { slug: 'kvartalen-izvestaj-2025', title: { mk: 'Квартален извештај за 2025', en: 'Quarterly report for 2025' }, publish: false, kind: { mk: 'Квартален извештај', en: 'Quarterly report' }, hold: HOLD },
  { slug: 'zavrsna-smetka-2025', title: { mk: 'Завршна сметка на буџетот за 2025', en: 'Final account of the budget for 2025' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'godisen-izvestaj-2025', title: { mk: 'Годишен извештај за 2025', en: 'Annual report for 2025' }, publish: false, kind: { mk: 'Годишен извештај', en: 'Annual report' }, hold: HOLD },
  { slug: 'statut', title: { mk: 'Статут на Општина Аеродром (две верзии)', en: 'Statute of the Municipality of Aerodrom (two versions)' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026-tabeli': 'money', 'prv-rebalans-2026': 'money', 'predlog-budzet-2027': 'money', 'godisna-smetka-2025': 'money', 'kvartalen-izvestaj-2025': 'money',
  'zavrsna-smetka-2025': 'money', 'godisen-izvestaj-2025': 'money', statut: 'decisions',
}
