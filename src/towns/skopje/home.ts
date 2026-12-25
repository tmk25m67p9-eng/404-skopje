import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). Written 18 Dec 2026, NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Градот објавува многу, но дел од тоа не може да се пребара или не го најдовме.', en: 'The law asks for the budget, decisions and services to be public and reachable. The City publishes a lot, but some of it cannot be searched, or we did not find it.' },
  examples: [
    { n: 1, icon: 'coins-hand', title: { mk: 'Буџетите за 2025 и 2026 се скенирани', en: 'The 2025 and 2026 budgets are scans' }, why: { mk: 'На ниту една од 362 страници од шесте преземени буџетски документи нема текст.', en: 'Not one of the 362 pages of the six budget documents downloaded has any text.' } },
    { n: 7, icon: 'file-text', title: { mk: '„Пријави проблем“ не води никаде', en: '“Report a problem” leads nowhere' }, why: { mk: 'Го притискате копчето, а не се отвора ништо.', en: 'You press the button and nothing opens.' } },
    { n: 5, icon: 'bank-fill', title: { mk: 'Нема дневни редови на страницата „Совет“', en: 'No agendas on the “Council” page' }, why: { mk: 'Страницата ги има само членовите на Советот.', en: 'The page has only the Council’s members.' } },
    { n: 9, icon: 'exclamation-triangle', title: { mk: '„Младинска картичка“ дава 404', en: '“Youth Card” gives a 404' }, why: { mk: 'Копчето на насловната не води до страница.', en: 'The button on the home page does not reach a page.' } },
  ],
}
