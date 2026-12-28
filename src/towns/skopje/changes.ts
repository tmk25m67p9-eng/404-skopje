import type { Changes } from '../../town/types'

/**
 * What changed in the City of Skopje's findings, newest first. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [
  ], method: [
    { date: '2026-12-28', text: { mk: "Наод 21 е исправен: пишуваше дека не најдовме кој е службеното лице за информации. Лицето е наведено со име и е-пошта на страницата „Контакт“, под „Корисни контакти“; недостасува телефон, а список на информации не најдовме. Нивото е спуштено од „суштинско“ на „важно“.", en: "Finding 21 is corrected: it said we did not find who the information officer is. The officer is named with an e-mail on the “Contact” page, under “Useful contacts”; the telephone is missing, and we found no list of information. Lowered from Substantial to Important." }, findings: [21], wrong: { findings: [21], as: 'corrected', by: 'us' } },
    { date: '2026-12-28', text: { mk: "Два училишни сајта што претходно не можеа да се прочитаат сега се отвораат; на прочитаните страници нема контакт за заштитено пријавување. Без контакт се 18 од 22 училишта, не 16.", en: "Two school sites that could not be read before now open; no contact for protected reporting was found on the pages read. 18 of 22 schools have none, not 16." }, findings: [23] },
    { date: '2026-12-26', text: { mk: 'Во алатката „Каде оди денарот“ лентите кај приходите се исправени: секоја сега е споредена со најголемиот извор. Износите беа точни.', en: 'In the tool “Where the denar goes” the bars for income are corrected: each is now compared with the largest source. The amounts were right.' } },
    { date: '2026-12-26', text: { mk: 'На страницата „Договори за сајтовите“ точките и запирките во износите беа заменети (1,770,000 наместо 1.770.000). Износите се исти, сега се напишани правилно.', en: 'On the page “Website contracts” the points and commas in the amounts were swapped (1.770.000 instead of 1,770,000). The amounts are the same and are now written correctly.' } },
    { date: '2026-12-25', text: { mk: 'Кај 4 наоди е додадено што тие не значат или што не е проверено.', en: '4 findings now say what they do not mean, or what was not checked.' }, findings: [3, 4, 15, 16] },
    { date: '2026-12-24', text: { mk: 'Наод 4 сега кажува и колку договори порталот ги означува како раскинати.', en: 'Finding 4 now also says how many contracts the portal marks as terminated.' }, findings: [4] },
  ] }
