/**
 * The 18th session of the Council of Aerodrom, held on 26 November 2026. The three items are those of the invitation posted on 20 Nov 2026 and
 * the acts printed in Official Gazette no. 20 of 26 Nov 2026 (a Word file; its list of contents and the three acts were read on 18 Dec 2026); the plain
 * sentences are ours. The votes are from the minutes of the 18th session (a Word file on the site), read on 27 Dec 2026; no speeches are given.
 * No private individuals' names are copied. Written by an unattended run on 18 Dec 2026, NOT reviewed.
 */
import type { Decision } from '../../town/types'

export const GAZETTE_20_PAGE = 'https://aerodrom.gov.mk/municipality-official-gazettes/'

export const DECISIONS: Decision[] = [
  { n: 1, topic: 'money', title: 'Одлука за измена на распоредот на средствата во буџетот на Општина Аеродром за 2026 година',
    plain: { mk: 'Средствата во буџетот за 2026 се распоредени поинаку; сумите по ставки се во табела во гласникот. Гласање: 16 за.', en: 'The money in the 2026 budget was allocated differently; the amounts by line are in a table in the gazette. Vote: 16 for.' } },
  { n: 2, topic: 'planning', title: 'План за измена на Планот на програмите за развој за периодот 2026-2028 година',
    plain: { mk: 'Планот на програмите за развој за 2026 до 2028 е изменет. Гласање: 16 за.', en: 'The plan of development programmes for 2026 to 2028 was amended. Vote: 16 for.' } },
  { n: 3, topic: 'kids', title: 'Одлука за одобрување дополнителни финансиски средства на основните училишта и детските градинки на територијата на Општина Аеродром',
    plain: { mk: 'Основните училишта и детските градинки добиваат дополнителни пари за струја, одржување на згради, примарна здравствена заштита, градба и надоместоци. Гласање: 16 за.', en: 'The primary schools and kindergartens get extra money for electricity, building upkeep, primary health care, building work and allowances. Vote: 16 for.' },
    you: { mk: 'Ако имате дете во основно училиште или градинка во Аеродром.', en: 'If your child goes to a primary school or kindergarten in Aerodrom.' } },
]
