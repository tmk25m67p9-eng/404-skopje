import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). Written 18 Dec 2026, NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Сарај објавува многу, но дел од тоа не може да се пребара или не го најдовме.', en: 'The law asks for the budget, decisions and services to be public and reachable. Saraj publishes a lot, but some of it cannot be searched, or we did not find it.' },
  examples: [
    { n: 1, icon: 'coins-hand', title: { mk: 'Буџетот и завршната сметка се скенирани', en: 'The budget and final account are scans' }, why: { mk: 'На ниту една од 25-те страници на буџетот за 2024 и завршната сметка за 2024 нема текст.', en: 'Not one of the 25 pages of the 2024 budget and the 2024 final account has any text.' } },
    { n: 3, icon: 'file-text', title: { mk: 'Не најдовме донесен буџет за 2025 и 2026', en: 'No adopted budget for 2025 or 2026 was found' }, why: { mk: 'Списокот „Буџет“ завршува со 2024; предлозите се само вести.', en: 'The “Budget” list ends with 2024; the drafts are only news items.' } },
    { n: 7, icon: 'bank-fill', title: { mk: 'Нема записници од седниците', en: 'No minutes of sessions' }, why: { mk: 'За седниците има само кратки вести, без дневен ред, записник или снимка.', en: 'Sessions appear only as short news items, with no agenda, minutes or recording.' } },
    { n: 19, icon: 'exclamation-triangle', title: { mk: 'Копче и линкови без име', en: 'A button and links with no name' }, why: { mk: 'Читачот на екран не може да каже каде водат.', en: 'A screen reader cannot say where they lead.' } },
  ],
}
