import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples, each a finding in the register. Written 22 Dec 2026, NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Во Чаир недостигаат цели периоди од службениот гласник и финансиските извештаи.', en: 'The law asks for the budget, decisions and services to be public and accessible. In Čair whole stretches of the official gazette and the financial reports are missing.' },
  examples: [
    { n: 1, icon: 'bank-fill', title: { mk: 'Гласникот има празнини', en: 'The gazette has gaps' }, why: { mk: 'Нема ниту еден број за 2024, а за 2026 само еден.', en: 'No issue for 2024, and only one for 2026.' } },
    { n: 2, icon: 'coins-hand', title: { mk: 'Нема сметка за 2024', en: 'No account for 2024' }, why: { mk: 'Последната завршна сметка е за 2023.', en: 'The newest final account is for 2023.' } },
    { n: 5, icon: 'chat-left-text', title: { mk: 'Советниците немаат контакт', en: 'Councillors have no contact' }, why: { mk: 'Наведени се само имиња.', en: 'Only names are listed.' } },
    { n: 10, icon: 'mail-open', title: { mk: 'Формуларот покажува код', en: 'The form shows code' }, why: { mk: 'Порака не може да се прати.', en: 'No message can be sent.' } },
  ],
}
