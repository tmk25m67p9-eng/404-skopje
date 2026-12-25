import type { StoryFacts } from '../../stories'

/** Čair's own words for the shared stories (src/stories.ts). Every figure comes from a finding. Written 22 Dec 2026, NOT reviewed. */
export const STORY_FACTS: Record<string, StoryFacts> = {
  documents: {
    headline: { mk: 'Гласникот и финансиските извештаи имаат празнини', en: 'The gazette and the financial reports have gaps' },
    gist: { mk: 'Недостигаат броеви на гласникот и финансиски извештаи.', en: 'Gazette issues and financial reports are missing.' },
    why: {
      mk: 'На сајтот нема ниту еден број на службениот гласник за 2024, нема завршна сметка за 2024 и нема квартални извештаи по 2023 година. Последната завршна сметка, за 2023, е скенирана без текст.',
      en: 'The site has no gazette issue for 2024, no final account for 2024 and no quarterly report after 2023. The newest final account, for 2023, is a scan with no text.',
    },
  },
  services: {
    headline: { mk: 'Формуларот за порака не работи', en: 'The message form does not work' },
    gist: { mk: 'На местото на формуларот стои код.', en: 'Code is shown where the form should be.' },
    why: { mk: 'На контактната страница наместо формулар се гледа код, па порака не може да се прати од сајтот. Наведени се адреса на е-пошта и телефони.', en: 'The contact page shows code instead of a form, so no message can be sent from the site. An e-mail address and telephone numbers are given.' },
  },
  say: {
    headline: { mk: 'Не се гледа што расправал и одлучил советот', en: 'What the council debated and decided cannot be seen' },
    gist: { mk: 'Без дневен ред и записници од седниците.', en: 'No agendas or minutes of sessions.' },
    why: { mk: 'Не најдовме дневни редови, записници ниту преглед на одлуките по седници.', en: 'We found no agendas, no minutes and no summary of decisions session by session.' },
  },
  screenreader: {
    headline: { mk: 'Нема изјава за пристапност', en: 'No accessibility statement' },
    gist: { mk: 'Не најдовме изјава за пристапност.', en: 'We found no accessibility statement.' },
    why: { mk: 'Без изјава посетителот не знае што на сајтот не е пристапно и кому да пријави. Самите страници не се проверени за пристапност.', en: 'Without a statement a visitor does not know what on the site is not accessible or whom to tell. The pages themselves were not checked for accessibility.' },
  },
  template: {
    headline: { mk: 'Празни страници во главното мени', en: 'Empty pages in the main menu' },
    gist: { mk: 'Две страници имаат само наслов.', en: 'Two pages have a title and nothing else.' },
    why: { mk: '„Секретар на општината“ и „Информации од јавен карактер“ се во главното мени, а имаат само наслов.', en: '“Secretary of the municipality” and “Information of public character” are in the main menu and have a title only.' },
  },
}
