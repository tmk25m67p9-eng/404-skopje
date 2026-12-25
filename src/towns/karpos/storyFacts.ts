import type { StoryFacts } from '../../stories'

/**
 * Karpoš's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Written 6 Dec 2026 from the findings of 29 and 30 Nov 2026. NOT yet reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    gist: { mk: 'Банери на насловната не водат до страница, а еден линк отвора „Страницата не е пронајдена“.', en: 'Home-page banners do not reach a page, and one link opens “Page not found”.' },
    hook: { big: { mk: '3', en: '3' }, line: { mk: 'банери на насловната не стигнуваат до страница', en: 'home-page banners do not reach a page' } },
    why: {
      mk: 'Три банери на насловната не стигнуваат до страница, „Мојата картичка“ води на адреса што не води до сајт, а еден линк завршува на „Страницата не е пронајдена“ (проверено на 24.12.2026).',
      en: 'Three banners on the home page do not reach a page, “My card” leads to an address with no website, and one link ends at “Page not found” (checked on 24 Dec 2026).',
    },
  },
  documents: {
    headline: { mk: 'Буџетот и гласниците не може да се пребараат', en: 'The budget and gazettes can’t be searched' },
    gist: { mk: 'Буџетот не се пребарува на кирилица, а повеќето гласници немаат текст за пребарување.', en: 'The budget cannot be searched in Cyrillic, and most gazettes have no searchable text.' },
    hook: { big: { mk: '12 од 19', en: '12 of 19' }, line: { mk: 'гласници од 2026 немаат ниту една страница што се пребарува', en: 'gazettes of 2026 have not one page that can be searched' } },
    why: {
      mk: 'Во 12 од 19 службени гласници од 2026 ниту една страница не се пребарува, буџетот за 2026 е запишан со латинични кодови, а годишниот извештај за 2025 (25 страници) нема текст освен заглавието. Пребарување на македонски не наоѓа збор или износ.',
      en: 'In 12 of the 19 official gazettes of 2026 not one page can be searched, the 2026 budget is stored as Latin codes, and the 2025 annual report (25 pages) has no text apart from its header. A search in Macedonian finds no word or amount.',
    },
    lever: {
      text: {
        mk: 'Три гласници од 2026 (бр. 11, 14 и 15) се пребарливи од почеток до крај, а страницата „Буџет“ нуди и Excel-табели.',
        en: 'Three 2026 gazettes (nos. 11, 14 and 15) can be searched from start to end, and the Budget page also offers Excel tables.',
      },
      findings: [1, 7],
    },
  },
  services: {
    headline: { mk: 'Барањата се датотеки, а линкот за пријава не одговори', en: 'Requests are files, and the report link did not answer' },
    gist: { mk: 'Барањата се преземаат како датотеки, а „Пријави проблем“ не се отвора.', en: 'Requests are files to download, and “Report a problem” does not open.' },
    hook: { big: { mk: '60', en: '60' }, line: { mk: 'линкови до датотеки на страницата со формулари, без формулар што се праќа преку интернет', en: 'links to files on the forms page, with no form that can be sent online' } },
    why: {
      mk: 'Главната страница со формулари нуди 60 линкови до датотеки и ниту еден формулар што се пополнува или праќа преку интернет. Линкот „Пријави проблем“ не одговори при проверките на 29.11 и на 24.12.2026.',
      en: 'The main forms page offers 60 links to files and no form that can be filled in or sent online. The “Report a problem” link did not answer when checked on 29 Nov and on 24 Dec 2026.',
    },
  },
  say: {
    headline: { mk: 'Тешко е да се следи што расправа Советот', en: 'It is hard to follow what the Council discusses' },
    gist: { mk: 'Повеќето покани се објавени помалку од 7 дена пред седницата, а дел од записите недостасуваат.', en: 'Most invitations appear less than 7 days before the session, and some records are missing.' },
    why: {
      mk: 'Од 16 објавени покани за седници, 13 се појавиле 2 до 6 дена пред седницата. Нема записник од 14. седница, а 4 од 69 снимки се приватни. Меѓу вестите не е пронајдена најава за јавна расправа во 2026.',
      en: 'Of 16 published invitations to sessions, 13 appeared 2 to 6 days before the session. There are no minutes for the 14th, and 4 of 69 recordings are private. No 2026 announcement of a public hearing was found among the news.',
    },
    lever: {
      text: {
        mk: 'Записниците од 17. и 18. седница се пребарливи, а една страница наведува линкови до 69 снимки.',
        en: 'The minutes of the 17th and 18th sessions can be searched, and one page lists links to 69 recordings.',
      },
      findings: [12, 41],
    },
  },
  contact: {
    headline: { mk: 'Не секаде е јасно до кого да се обратите', en: 'It isn’t always clear who to turn to' },
    gist: { mk: 'За пријава на неправилност во општината се наведени само лица во неа. Кај повеќето училишта лице не е пронајдено.', en: 'To report wrongdoing, only people at the municipality are named. At most schools no person was found.' },
    why: {
      mk: 'Страницата „Пријави корупција“ наведува само две лица што работат во општината. Од десетте основни училишта, лице за заштитено пријавување е пронајдено кај едно, а службеник за информации со телефон и е-пошта кај три.',
      en: 'The “Report corruption” page names only two people who work at the municipality. Of the ten primary schools, a person for protected reporting was found at one, and an information officer with telephone and e-mail at three.',
    },
    lever: {
      text: {
        mk: 'Сите 27 советници имаат службена адреса на доменот karpos.gov.mk.',
        en: 'All 27 councillors have an official address on the karpos.gov.mk domain.',
      },
      findings: [13],
    },
  },
  screenreader: {
    headline: { mk: 'Тешко за слепите и слабовидите', en: 'Hard for blind and low-vision people' },
    gist: { mk: 'Илјадници слики немаат опис за читачите на екран.', en: 'Thousands of pictures have no description for screen readers.' },
    hook: { big: { mk: '26.824', en: '26,824' }, line: { mk: 'слики без опис меѓу прочитаните датотеки на сајтот', en: 'images with no description among the files read on the site' } },
    why: {
      mk: 'Во библиотеката на сајтот 26.824 од 27.760 прочитани слики немаат опис. Ниту една тестирана страница на општината, на училиштата или на градинките не ги поминува сите автоматски правила за пристапност.',
      en: 'In the site’s media library 26,824 of 27,760 images read have no description. No tested page of the municipality, the schools or the kindergartens passes all the automatic accessibility rules.',
    },
  },
  emergency: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    gist: { mk: 'На насловната нема број 112 ниту предупредување за итни случаи.', en: 'The home page has no number 112 and no emergency warning.' },
    hook: { big: { mk: '0 од 2', en: '0 of 2' }, line: { mk: 'прочитани насловни прикажуваат број 112 или предупредување', en: 'home pages read show the number 112 or a warning' } },
    why: {
      mk: 'Ни на насловната на karpos.gov.mk ни на регистарот на загадувачи не е пронајден бројот 112 или предупредување. Насловната нуди формулари за штети од невреме и за помош по поплава или пожар.',
      en: 'Neither the home page of karpos.gov.mk nor that of the register of polluters was found to show the number 112 or a warning. The home page offers forms for storm damage and for aid after a flood or fire.',
    },
  },
  template: {
    headline: { mk: 'Празни страници', en: 'Empty pages' },
    why: {
      mk: 'Пет страници имаат само наслов или ништо. Остатоците од шаблон се отстранети (проверено на 23.12.2026).',
      en: 'Five pages show only a title or nothing. The template left-overs were removed (checked 23 Dec 2026).',
    },
  },
}
