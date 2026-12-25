/**
 * The 30th session of the Council of Saraj, held on 15 November 2024: the newest session the site reports. The three decisions are those the municipality’s own
 * news post lists (an Albanian post of 15 Nov 2024); the plain sentences are ours. No news post of a later session was found, and the official gazette’s newest
 * issue (no. 33, 19 Feb 2025) was not opened, so decisions of 2025 and 2026 are not entered. No minutes were found, so no votes or speeches are given.
 * No private individuals’ names are copied. Written on 20 Dec 2026, NOT reviewed.
 */
import type { Decision } from '../../town/types'

export const SESSION_POST = 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-30-te-e-keshillit-komunal/'

export const DECISIONS: Decision[] = [
  { n: 1, topic: 'money', title: 'Rebalansi i Buxhetit të komunës së Sarajit për vitin 2024',
    plain: { mk: 'Буџетот за 2024 е изменет со ребаланс.', en: 'The 2024 budget was changed by a revision.' } },
  { n: 2, topic: 'other', title: 'Vendim për dhënien në shfrytëzim të përhershëm të sendeve të luajtshme',
    plain: { mk: 'Подвижни предмети се дадени на трајно користење; постот не кажува на кого и кои се.', en: 'Movable items were given for permanent use; the post does not say to whom or which items.' } },
  { n: 3, topic: 'other', title: 'Vendim për dhënie të pëlqimit të statutit të Ndërmarrjes Publike DELTAR – Shkup, për kapjen dhe trajtimin e qenve të pastrehë',
    plain: { mk: 'Дадена е согласност за статутот на јавното претпријатие „Делтар“ – Скопје, за фаќање и згрижување на бездомни кучиња.', en: 'Consent was given to the statute of the public enterprise “Deltar” – Skopje, for catching and caring for stray dogs.' } },
]
