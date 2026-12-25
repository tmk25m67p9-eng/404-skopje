import type { StoryFacts } from '../../stories'

/**
 * Gjorče Petrov's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Drafted by an unattended run on 18 Dec 2026 from the findings of that day. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  documents: {
    headline: { mk: 'Дел од документите се скенирани', en: 'Some of the documents are scans' },
    gist: { mk: 'Буџетот, завршната сметка и дел од гласниците не се пребаруваат на кирилица, листата на информации и планот за набавки се скенирани, а на страницата за квартални извештаи нема ниеден за 2026.', en: 'The budget, the final account and part of the gazettes cannot be searched in Cyrillic, the list of information and the procurement plan are scans, and the quarterly reports page has none for 2026.' },
    hook: { big: { mk: '44 од 50', en: '44 of 50' }, line: { mk: 'страници на буџетот за 2026 се со латинични кодови', en: 'pages of the 2026 budget are stored as Latin codes' } },
    why: {
      mk: 'Од 50-те страници на буџетот за 2026, 44 се со латинични кодови, а 84 од 93 страници на завршната сметка за 2025 исто така. Пет од 25 документи што ги отворивме се скенирани: годишниот план за набавки за 2026, листата на информации, извештајот за барањата, политиката за интегритет и планот за спречување корупција. На страницата со квартални извештаи нема ниеден за 2026, а страницата со измени на буџетот запира на 2024.',
      en: 'Of the 50 pages of the 2026 budget, 44 are stored as Latin codes, and so are 84 of the 93 pages of the 2025 final account. Five of the 25 documents we opened are scans: the 2026 annual procurement plan, the list of information, the report on requests, the integrity policy and the corruption-prevention plan. The quarterly reports page has none for 2026, and the budget revisions page stops at 2024.',
    },
    lever: {
      text: { mk: 'Статутот и Деловникот се на кирилица и се пребаруваат, а седум од 12-те службени гласници од 2026 се на кирилица на секоја страница.', en: 'The Statute and the Rules of Procedure are in Cyrillic and can be searched, and seven of the 12 official gazettes of 2026 are in Cyrillic on every page.' },
      findings: [3, 30],
    },
  },
  services: {
    headline: { mk: 'Пријавувањето на проблем не се гледа', en: 'Reports of a problem cannot be seen' },
    gist: { mk: 'Копчето „Пријави проблем“ води до општ формулар; пријавите не се прикажуваат.', en: 'The “Report a problem” button leads to a general form; reports are not shown.' },
    hook: { big: { mk: '1 формулар', en: 'One form' }, line: { mk: 'за сите пријави, без приказ на пријавите', en: 'for all reports, with no view of the reports' } },
    why: {
      mk: 'Копчето „Пријави проблем“ на насловната води до општиот формулар за контакт. Може да се користи без сметка, но пријавите и што е сторено со нив не се гледаат на сајтот.',
      en: 'The “Report a problem” button on the home page leads to the general contact form. It can be used without an account, but the reports and what was done about them are not shown on the site.',
    },
  },
  contact: {
    headline: { mk: 'Контактите: приватна пошта и надворешен орган', en: 'Contacts: a private mailbox and an outside body' },
    gist: { mk: 'Градинката дава приватна е-пошта, а страницата за укажувачи не наведува орган надвор од општината.', en: 'The kindergarten gives a private mailbox, and the whistleblower page names no body outside the municipality.' },
    hook: { big: { mk: 'yahoo.com', en: 'yahoo.com' }, line: { mk: 'е контактот на градинката на страницата на општината', en: 'is the kindergarten’s contact on the municipality’s page' } },
    why: {
      mk: 'Контактот на детската градинка е на бесплатен приватен сервис, а страницата за заштита на укажувачи наведува само лице во самата општина.',
      en: 'The kindergarten’s contact is on a free private service, and the whistleblower page names only a person inside the municipality.',
    },
  },
  screenreader: {
    headline: { mk: 'Слепите и слабовидните тешко го користат сајтот', en: 'Blind and low-vision residents have a hard time with the site' },
    gist: { mk: 'Слики без опис, сајт на македонски означен како англиски и изјава за пристапност само на англиски.', en: 'Pictures with no description, a Macedonian site marked as English and an accessibility statement only in English.' },
    hook: { big: { mk: '40 од 45', en: '40 of 45' }, line: { mk: 'слики на насловната немаат опис', en: 'pictures on the home page have no description' } },
    why: {
      mk: 'На насловната 40 од 45 слики немаат опис, сајтот на македонски е означен како англиски, седум правила за пристапност се прекршени и изјавата за пристапност е само на англиски.',
      en: 'On the home page 40 of 45 pictures have no description, the Macedonian site is marked as English, seven accessibility rules are broken and the accessibility statement is only in English.',
    },
  },
  emergency: {
    headline: { mk: 'На насловната нема 112', en: 'No 112 on the home page' },
    gist: { mk: 'Ниту број за итни случаи, ниту дел за предупредувања.', en: 'No emergency number and no section for warnings.' },
    hook: { big: { mk: '112', en: '112' }, line: { mk: 'го нема на насловната', en: 'is not on the home page' } },
    why: {
      mk: 'На насловната нема број 112 ниту дел за предупредувања. Проверени се насловната и страницата „Контакт“ на еден ден.',
      en: 'The home page shows no 112 and no section for warnings. The home page and the “Contact” page were checked on one day.',
    },
  },
  template: {
    headline: { mk: 'Празни страници', en: 'Empty pages' },
    gist: { mk: 'Тринаесет јавни страници немаат никаква содржина.', en: 'Thirteen public pages have no content at all.' },
    hook: { big: { mk: '13', en: '13' }, line: { mk: 'јавни страници се празни', en: 'public pages are empty' } },
    why: {
      mk: 'Тринаесет јавни страници немаат ништо: ниту текст, ниту линк, ниту слика, ниту рамка. Некои се наслови на делови од менито, чии подстраници се полни.',
      en: 'Thirteen public pages hold nothing: no text, link, picture or frame. Some are headings of menu sections whose subpages are full.',
    },
  },
}
