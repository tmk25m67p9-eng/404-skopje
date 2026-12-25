import type { DocInfo } from '../../town/types'

/**
 * Scanned documents of Gjorče Petrov. No readable copy of any of them was made (the unattended runs make none: private names must not appear
 * and no person has checked machine-read text). So the list only says what each document is and why it is held back.
 */
const HOLD = { mk: 'Скениран документ. Читлива копија не е направена: приватни имиња не се објавуваат, а текстот не го проверил човек.', en: 'A scanned document. No readable copy was made: private names are not published, and no person has checked the text.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'godisen-plan-nabavki-2026', title: { mk: 'Годишен план за јавни набавки 2026', en: 'Annual procurement plan 2026' }, publish: false, kind: { mk: 'План за набавки', en: 'Procurement plan' }, hold: HOLD },
  { slug: 'lista-na-informacii-2024', title: { mk: 'Листа на информации од јавен карактер (2024)', en: 'List of public information (2024)' }, publish: false, kind: { mk: 'Листа на информации', en: 'List of information' }, hold: HOLD },
  { slug: 'izvestaj-informacii-2025', title: { mk: 'Годишен извештај за барањата за информации за 2025', en: 'Annual report on requests for information for 2025' }, publish: false, kind: { mk: 'Извештај', en: 'Report' }, hold: HOLD },
  { slug: 'politika-integritet', title: { mk: 'Политика за интегритет', en: 'Integrity policy' }, publish: false, kind: { mk: 'Политика', en: 'Policy' }, hold: HOLD },
  { slug: 'plan-korupcija-2021', title: { mk: 'Годишен план за спречување корупција (2021)', en: 'Annual corruption-prevention plan (2021)' }, publish: false, kind: { mk: 'План', en: 'Plan' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'godisen-plan-nabavki-2026': 'money', 'lista-na-informacii-2024': 'rights', 'izvestaj-informacii-2025': 'rights', 'politika-integritet': 'rights', 'plan-korupcija-2021': 'rights',
}
