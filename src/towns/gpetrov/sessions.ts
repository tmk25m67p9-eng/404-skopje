/**
 * Council sessions of Gjorče Petrov, from the list of decisions that call a session, read on 29 December 2026. The dates are inside the PDF files,
 * all 17 of which were opened: the 8th and 10th on 22 December 2026, the others on 29 December 2026.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Почетната страница на сајтот и првата страница на каналот на YouTube, до кој води: 12 преноси и 30-те најнови видеа, без седница меѓу нив. Facebook не е проверен.', en: 'The home page of the site and the first page of the YouTube channel it links to: 12 streams and the 30 newest videos, no session among them. Facebook was not checked.' },
  about: { mk: 'Датумите се од решенијата за свикување, објавени на сајтот како PDF. Дали седницата навистина се одржа тој ден, не е проверено. Седниците од претходните состави не ги собравме.', en: 'The dates are from the decisions that call each session, published on the site as PDF files. Whether the session was held on that day was not checked. We did not collect the sessions of earlier councils.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 16, date: '2026-11-13', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_sestnaeseta_sednica_sovet.pdf' },
      { n: 15, date: '2026-10-30', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/reseija_sednici_na_sovet_2017_2025/resenie_petnaeseta_sednica_sovet.pdf' },
      { name: { mk: 'Свечена седница', en: 'Ceremonial session' }, date: '2026-09-18', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_prva_svecena_sednica.pdf' },
      { n: 14, date: '2026-09-15', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_cetirinarinaeseta_sednica_sovet.pdf' },
      { n: 13, date: '2026-08-27', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_trinaeseta_sednica_sovet.pdf', note: { mk: 'Во решението пишува 27.8.2025, четврток. Тоа е од 20 август 2026, а во 2026 година 27 август е четврток, па сметаме дека годината е погрешно напишана.', en: 'The decision says 27 Aug 2025, a Thursday. It is dated 20 August 2026, and in 2026 the 27th of August is a Thursday, so we take the year to be a slip.' } },
      { n: 12, date: '2026-07-03', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_dvanaeseta_sednica_sovet.pdf' },
      { n: 11, date: '2026-06-18', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_edinaesta_sednica_sovet.pdf', note: { mk: 'На сајтот и оваа одлука е насловена „Десета седница“; во името на датотеката стои единаесетта.', en: 'On the site this decision too is titled “Tenth session”; the file’s name says eleventh.' } },
      { n: 10, date: '2026-05-21', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_deseta_sednica_sovet.pdf' },
      { n: 9, date: '2026-04-29', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenie_deveta_sednica_sovet.pdf' },
      { n: 8, date: '2026-03-13', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_osma_sednica_sovet.pdf' },
      { n: 7, date: '2026-02-27', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_sedma_sednica_sovet.pdf' },
      { n: 6, date: '2026-01-30', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_sesta_sednica.pdf' },
      { n: 5, date: '2025-12-24', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_peta_sednica.pdf' },
      { n: 4, date: '2025-12-15', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_cetvrta_sednica.pdf' },
      { n: 3, date: '2025-12-04', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_treta_sednica.pdf' },
      { n: 2, date: '2025-11-14', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_vtora_sednica.pdf' },
      { name: { mk: 'Конститутивна седница', en: 'Constitutive session' }, date: '2025-11-07', from: 'invitation', href: 'https://opstinagpetrov.gov.mk/wp-content/uploads/resenija_sednici_na_sovet/resenija_sednici_na_sovet_2025_2029/resenie_prva_konstutivna_sednica.pdf' },
    ] },
  ],
}
