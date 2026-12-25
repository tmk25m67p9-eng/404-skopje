import type { Changes } from '../../town/types'

/**
 * What changed in Aerodrom's findings, newest first. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [
  { finding: 3, status: 'fixed', date: '2026-12-22', evidence: 'https://aerodrom.gov.mk/municipality-documents/', text: { mk: 'На страницата „Документи“ сега има „Тримесечен финансиски извештај за јули, август и септември 2026“, со датум 25.11.2026. Датотеката не е отворена.', en: 'The “Documents” page now lists the quarterly financial report for July, August and September 2026, dated 25 Nov 2026. The file was not opened.' } },
], method: [
    { date: '2026-12-25', text: { mk: 'Наодите 25, 28 и 29 сега ги наведуваат и измените што го менуваат само рокот на договорот.', en: 'Findings 25, 28 and 29 now also list the amendments that change only the duration of the contract.' }, findings: [25, 28, 29] },
    { date: '2026-12-25', text: { mk: 'Кај 4 наоди е додадено што тие не значат или што не е проверено.', en: '4 findings now say what they do not mean, or what was not checked.' }, findings: [4, 5, 7, 11] },
    { date: '2026-12-24', text: { mk: 'Наод 5 е исправен: пишуваше само дека порталот го покажува договорот со целата вредност. Во записот на порталот пишува и дека е раскинат на 3.6.2024.', en: 'Finding 5 is corrected: it said only that the portal shows the contract at full value. The portal’s record also says that it was terminated on 3 Jun 2024.' }, findings: [5], wrong: { findings: [5], as: 'corrected', by: 'us' } },
    { date: '2026-12-24', text: { mk: 'Наод 4 сега кажува и колку договори порталот ги означува како раскинати.', en: 'Finding 4 now also says how many contracts the portal marks as terminated.' }, findings: [4] },
  { date: '2026-12-23', text: { mk: 'Наод 37 е исправен: тврдеше дека проблем се пријавува само со сметка или по телефон. Сликата „Пријави проблем!“ на насловната води до страница за разговор каде што до копчето за порака не се бара сметка, а наведениот телефон е за закажување превоз на кабаст отпад. Нивото е спуштено на „важно“.', en: 'Finding 37 is corrected: it said that reporting a problem takes an account or a telephone call. The picture “Report a problem!” on the home page leads to a chat page where no account is asked for up to the message button, and the telephone it named is for booking the collection of bulky waste. Lowered to Important.' }, findings: [37], wrong: { findings: [37], as: 'corrected', by: 'us' } },
  { date: '2026-12-19', text: { mk: 'Наод 6 е исправен: тврдеше дека страницата за буџетот има Excel-табели за буџетот за 2026. Ги има само за измените на буџетот.', en: 'Finding 6 is corrected: it said the budget page has Excel tables for the 2026 budget. It has them only for the revisions.' }, findings: [6], wrong: { findings: [6], as: 'corrected', by: 'us' } },
  { date: '2026-12-18', text: { mk: 'За доцнење се смета само она чиј рок е запишан во наведен извор.', en: 'Something counts as late only when its deadline is written in a cited source.' } },
] }
