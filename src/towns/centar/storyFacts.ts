import type { StoryFacts } from '../../stories'

/**
 * Centar's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Written 6 Dec 2026 from the findings of 1 Dec 2026. NOT yet reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    headline: { mk: 'Копчиња и линкови што водат никаде', en: 'Buttons and links that lead nowhere' },
    gist: { mk: 'Копчето за резервација на Јадро и документи кај едно училиште водат до страници што не постојат.', en: 'Jadro’s booking button and documents at one school lead to pages that do not exist.' },
    hook: { big: { mk: '20', en: '20' }, line: { mk: 'линкови кај едно училиште водат на адреса што не постои на интернет', en: 'links at one school lead to an address that does not exist on the internet' } },
    why: {
      mk: 'На „Јадро“ копчето „Резервирај простор“ води на „404“, кај едно училиште 20 линкови водат на адреса што постои само на компјутерот на кој сајтот бил правен, а на сајтот на општината 7 од 1.118 проверени линкови не се отвораат (проверено на 1.12.2026).',
      en: 'At Jadro the “Reserve a space” button leads to “404”, at one school 20 links lead to an address that exists only on the computer the site was built on, and on the municipality’s site 7 of 1,118 checked links do not open (checked on 1 Dec 2026).',
    },
  },
  documents: {
    headline: { mk: 'Буџетите се скенирани, а дел од извештаите не се пронајдени', en: 'Budgets are scans, and some reports weren’t found' },
    gist: { mk: 'Буџетите и завршната сметка за 2025 не се пребаруваат, а дел од извештаите и плановите не се пронајдени.', en: 'The budgets and the 2025 final account can’t be searched, and some reports and plans weren’t found.' },
    hook: { big: { mk: '0 од 320', en: '0 of 320' }, line: { mk: 'страници од пет буџетски документи имаат текст што се пребарува', en: 'pages of five budget documents have text that can be searched' } },
    why: {
      mk: 'Ниту на една од 320-те страници од буџетите, предлогот и измената нема текст, завршната сметка за 2025 е скенирана, а 182 од 892 страници во гласниците за 2026 се скенирани на кои се пребарува само заглавието. Финансиски план не е пронајден кај ниту едно од 7-те училишта и 3-те градинки.',
      en: 'Not one of the 320 pages of the budgets, the draft and the revision has any text, the 2025 final account is a scan, and 182 of the 892 pages of the 2026 gazettes are scans on which only the header can be searched. No financial plan was found at any of the 7 schools or 3 kindergartens.',
    },
    lever: {
      text: {
        mk: 'Статутот и Деловникот на Советот се пребаруваат, а годишниот извештај за 2025 може да се пребара на 60 од 62 страници.',
        en: 'The Statute and the Council’s Rules of Procedure can be searched, and the 2025 annual report on 60 of its 62 pages.',
      },
      findings: [5, 2],
    },
  },
  services: {
    headline: { mk: 'Пријавата не може да се следи', en: 'A report can’t be followed' },
    gist: { mk: 'Пријавите и нивниот исход не се прикажуваат, а во регистарот на услуги недостасуваат податоци.', en: 'Reports and what became of them are not shown, and the register of services lacks information.' },
    hook: { big: { mk: '3 од 9', en: '3 of 9' }, line: { mk: 'услуги во регистарот ги имаат сите пет проверени податоци', en: 'services in the register give all five items looked for' } },
    why: {
      mk: 'Предлог или проблем се праќа преку формулар, но на сајтот не се гледа што било потоа. Од 9 услуги во регистарот, кај 5 полето за рок на жалба е празно (проверено на 1.12.2026).',
      en: 'A suggestion or problem is sent through a form, but the site does not show what happened next. Of the 9 services in the register, 5 have an empty field for the appeal time (checked on 1 Dec 2026).',
    },
  },
  say: {
    headline: { mk: 'Тешко е да се следи што одлучува Советот', en: 'It is hard to follow what the Council decides' },
    gist: { mk: 'Повеќето покани доаѓаат доцна, а записници од седниците не се пронајдени.', en: 'Most invitations come late, and no minutes of sessions were found.' },
    hook: { big: { mk: '9 од 14', en: '9 of 14' }, line: { mk: 'покани за седници се објавени помалку од 7 дена пред седницата', en: 'invitations to sessions appeared less than 7 days ahead' } },
    why: {
      mk: '9 од 14 покани за редовни седници се објавени помалку од 7 дена пред седницата, на страниците за седниците не е пронајден записник, а за измената што ги намали расходите на буџетот не е пронајдена објава со таа тема во насловот.',
      en: '9 of 14 invitations to regular sessions appeared less than 7 days before the session, no minutes were found on the session pages, and no post headlined on the revision that cut the budget’s spending was found.',
    },
    lever: {
      text: {
        mk: 'Сите 15 седници од декември 2025 до ноември 2026 имаат јавна снимка на каналот на општината.',
        en: 'All 15 sessions from December 2025 to November 2026 have a public recording on the municipality’s channel.',
      },
      findings: [16],
    },
  },
  contact: {
    headline: { mk: 'Не секаде е јасно до кого да се обратите', en: 'It isn’t always clear who to turn to' },
    gist: { mk: '„Пријави корупција“ е празна страница, а кај повеќето училишта, градинки и друштва лице за информации со сите контакти не е пронајдено.', en: '“Report corruption” is an empty page, and at most schools, kindergartens and companies no information officer with full contacts was found.' },
    hook: { big: { mk: '2 од 13', en: '2 of 13' }, line: { mk: 'тела имаат службено лице за информации со име, телефон и е-пошта', en: 'bodies give an information officer with a name, telephone and e-mail' } },
    why: {
      mk: 'Страницата „Пријави корупција“ има само наслов. Од 14 училишта, градинки и друштва, службено лице за информации со име, телефон и е-пошта е пронајдено кај 3, а контакт за заштитено пријавување кај 1.',
      en: 'The “Report corruption” page has only its heading. Of 14 schools, kindergartens and companies, an information officer with a name, telephone and e-mail was found at 3, and a contact for protected reporting at 1.',
    },
    lever: {
      text: {
        mk: 'Сите 22 наведени советници имаат службена адреса на доменот centar.gov.mk.',
        en: 'All 22 councillors listed have an official address on the centar.gov.mk domain.',
      },
      findings: [38],
    },
  },
  screenreader: {
    headline: { mk: 'Пречки за луѓето со попреченост', en: 'Barriers for people with disabilities' },
    gist: { mk: 'Повеќето тестирани страници не ги поминуваат автоматските правила за пристапност.', en: 'Most tested pages fail the automatic accessibility rules.' },
    hook: { big: { mk: '58 од 61', en: '58 of 61' }, line: { mk: 'тестирани страници на училиштата, градинките и друштвата имаат сериозен пропуст', en: 'tested pages of the schools, kindergartens and companies have a serious failure' } },
    why: {
      mk: 'Сериозен пропуст има на сите 11 тестирани страници на општината и на 58 од 61 страница на училиштата, градинките и друштвата. Десетте најнови видеа на општината имаат само автоматски титлови.',
      en: 'All 11 tested pages of the municipality have a serious failure, as do 58 of 61 pages of the schools, kindergartens and companies. The municipality’s ten newest videos have only automatic captions.',
    },
  },
  emergency: {
    headline: { mk: 'Нема број 112 на насловните', en: 'No number 112 on the home pages' },
    gist: { mk: 'Бројот 112 не е пронајден на насловната на општината ниту на насловните на училиштата, градинките и друштвата.', en: 'The number 112 was not found on the home page of the municipality or of its schools, kindergartens and companies.' },
    hook: { big: { mk: '0 од 12', en: '0 of 12' }, line: { mk: 'насловни на училишта, градинки и друштва го имаат бројот 112 во текстот', en: 'home pages of schools, kindergartens and companies have the number 112 in their text' } },
    why: {
      mk: 'На насловната на centar.gov.mk не е пронајден бројот 112, ни во текстот ни на сликите. Во текстот го нема ниту на насловните на 13-те сајтови на училиштата, градинките и друштвата.',
      en: 'The number 112 was not found on the home page of centar.gov.mk, in its text or pictures. It is not in the text of any of the 13 school, kindergarten and company home pages either.',
    },
  },
  template: {
    headline: { mk: 'Празни страници и остатоци од шаблон', en: 'Empty pages and template leftovers' },
    why: {
      mk: 'Четири страници на општината имаат само наслов, во „Политика на приватност“ стои „XXX“, а на сајтот на претпријатието за паркирање 11 страници имаат само наслов.',
      en: 'Four pages of the municipality have only a heading, “XXX” stands in the privacy policy, and on the parking company’s site 11 pages have only a heading.',
    },
  },
}
