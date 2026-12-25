import type { Changes } from '../../town/types'

/**
 * What changed in Kisela Voda's findings, newest first. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [
    { finding: 1, status: 'fixed', date: '2026-12-24', evidence: 'https://opstinakiselavoda.gov.mk/', text: { mk: 'Скриениот блок со линкови за коцкање повеќе го нема во кодот на насловната. Прочитано во прелистувач и со програма. Другите страници не се прегледани.', en: 'The hidden block of gambling links is gone from the home page’s code. Read in a browser and by a program. Other pages were not looked at.' } },
  ], method: [
    { date: '2026-12-25', text: { mk: 'Наод 26 сега ја наведува и измената од 5 јануари 2024, што не ја менува вредноста на договорот.', en: 'Finding 26 now also lists the amendment of 5 January 2024, which does not change the value of the contract.' }, findings: [26] },
    { date: '2026-12-25', text: { mk: 'Кај 3 наоди е додадено што тие не значат или што не е проверено.', en: '3 findings now say what they do not mean, or what was not checked.' }, findings: [9, 10, 11] },
    { date: '2026-12-24', text: { mk: 'Наод 24 е исправен: измената е само за еден дел од набавката (огласи во прв дневен весник на македонски јазик), а проценетата вредност е за сите делови заедно. Тоа не пишуваше.', en: 'Finding 24 is corrected: the amendment is for one part of the procurement only (notices in a first daily newspaper in Macedonian), and the estimated value is for all the parts together. The finding did not say so.' }, findings: [24], wrong: { findings: [24], as: 'corrected', by: 'us' } },
    { date: '2026-12-24', text: { mk: 'Наод 11 сега кажува и дека порталот еден договор го означува како раскинат.', en: 'Finding 11 now also says that the portal marks one contract as terminated.' }, findings: [11] },
  { date: '2026-12-20', text: { mk: 'Наод 6 е повлечен: тврдеше дека бројот 3 на службениот гласник од 2024 година нема линк, а страницата има линк до него. Бројот на наодот не се користи повторно.', en: 'Finding 6 is withdrawn: it said number 3 of the 2024 official gazette had no link, and the page does link it. The finding’s number is not used again.' }, wrong: { findings: [6], as: 'withdrawn', by: 'us' } },
  { date: '2026-12-20', text: { mk: 'За читање на opstinakiselavoda.gov.mk не беше потребен исклучок за сертификат: сертификатот е исправен. Исклучокот од 18.12.2026 важи само за старата адреса kiselavoda.gov.mk и не е употребен.', en: 'No certificate exception was needed to read opstinakiselavoda.gov.mk: its certificate is sound. The exception of 18 Dec 2026 covers only the old address kiselavoda.gov.mk and was not used.' }, findings: [2] },
] }
