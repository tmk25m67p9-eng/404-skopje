import type { StoryFacts } from '../../stories'

/**
 * The City of Skopje's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Written 18 Dec 2026 from the findings of that day. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  documents: {
    headline: { mk: 'Буџетите за 2025 и 2026 и годишната сметка за 2025 се скенирани', en: 'The 2025 and 2026 budgets and the 2025 annual account are scans' },
    gist: { mk: 'Донесените буџети, изменувањата и годишната сметка не се пребаруваат.', en: 'The adopted budgets, the amendments and the annual account cannot be searched.' },
    hook: { big: { mk: '0 од 362', en: '0 of 362' }, line: { mk: 'страници од шесте преземени буџетски документи имаат текст што се пребарува', en: 'pages of the six budget documents downloaded have text that can be searched' } },
    why: {
      mk: 'Ниту на една од страниците на буџетот за 2026 (66), буџетот за 2025 (66), изменувањата (60, 61 и 62) на буџетот за 2026 и годишната сметка за 2025 (47) нема текст што се пребарува. Извештаите за извршување на буџетот имаат текст.',
      en: 'Not one page of the 2026 budget (66), the 2025 budget (66), the three amendments (60, 61 and 62) to the 2026 budget and the 2025 annual account (47) has searchable text. The budget-execution reports do have text.',
    },
  },
  emergency: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    gist: { mk: 'Бројот 112 не е пронајден на насловната, а списокот „Поважни телефони“ го нема.', en: 'The number 112 was not found on the home page, and the “Important telephones” list does not have it.' },
    hook: { big: { mk: '0', en: '0' }, line: { mk: 'пати се споменува 112 или предупредување во текстот на насловната', en: 'mentions of 112 or a warning in the home page text' } },
    why: {
      mk: 'Во текстот на насловната на skopje.gov.mk не е пронајден бројот 112, ниту предупредување за итни случаи. Списокот „Поважни телефони“ има 192, 193, 194 и 195. Сликите не се читани.',
      en: 'The number 112 and any emergency warning were not found in the text of the home page of skopje.gov.mk. The “Important telephones” list has 192, 193, 194 and 195. The pictures were not read.',
    },
  },
  nowhere: {
    headline: { mk: 'Копчето „Младинска картичка“ на насловната дава 404', en: 'The “Youth Card” button on the home page gives 404' },
    gist: { mk: 'Од 64-те проверени линка на насловната, еден не се отвора.', en: 'Of the 64 links checked on the home page, one does not open.' },
    hook: { big: { mk: '1 од 64', en: '1 of 64' }, line: { mk: 'проверени линкови на насловната не се отвора', en: 'checked home-page links does not open' } },
    why: {
      mk: 'Копчето „Младинска картичка“ на насловната води до страница што одговара со „не е пронајдена“ (404).',
      en: 'The “Youth Card” button on the home page leads to a page that answers “not found” (404).',
    },
  },
  services: {
    headline: { mk: 'Копчето „Пријави проблем“ на македонски не води никаде', en: 'The Macedonian “Report a problem” button leads nowhere' },
    gist: { mk: 'Го притискате копчето, а не се отвора ништо. Формулар на македонски има, но под друго име.', en: 'You press the button and nothing opens. There is a form in Macedonian, but under another name.' },
    hook: { big: { mk: '404', en: '404' }, line: { mk: 'одговара адресата за пријава на проблем на македонската верзија', en: 'is the answer at the report-a-problem address in the Macedonian version' } },
    why: {
      mk: 'Жител што чита на македонски тешко наоѓа каде да пријави проблем: копчето на страницата „Граѓаните прашуваат“ не отвора ништо, а страницата за пријава не постои. Формуларот е под името „Граѓанска иницијатива“.',
      en: 'A resident reading in Macedonian can hardly find where to report a problem: the button on the “Citizens ask” page opens nothing, and the reporting page does not exist. The form is under the name “Civic initiative”.',
    },
  },
  say: {
    headline: { mk: 'На страницата „Совет“ нема седници, дневни редови и одлуки', en: 'The “Council” page has no sessions, agendas or decisions' },
    gist: { mk: 'Страницата ги има само членовите; дневен ред, записник и снимка не најдовме.', en: 'The page has only the members; we found no agenda, minutes or recording.' },
    hook: { big: { mk: '0', en: '0' }, line: { mk: 'дневни редови, записници или снимки од седници најдени на страницата „Совет“', en: 'agendas, minutes or recordings of sessions found on the “Council” page' } },
    why: {
      mk: 'Жител што сака да знае што разгледува Советот не наоѓа дневен ред или записник на страницата „Совет“. Службениот гласник е на посебна адреса.',
      en: 'A resident who wants to know what the Council is considering finds no agenda or minutes on the “Council” page. The official gazette is at a separate address.',
    },
  },
  screenreader: {
    headline: { mk: 'Слики, линкови и копче без име за читачите на екран', en: 'Pictures, links and a button with no name for screen readers' },
    gist: { mk: 'На насловната 13 од 32 слики немаат опис, а 13 линка и едно копче немаат име.', en: 'On the home page 13 of 32 pictures have no description, and 13 links and a button have no name.' },
    hook: { big: { mk: '13 од 32', en: '13 of 32' }, line: { mk: 'слики на насловната немаат ознака alt', en: 'images on the home page have no alt attribute' } },
    why: {
      mk: 'Читач на екран кажува „линк“ или „слика“ без да каже каде води или што покажува, па слепите и слабовидните не можат да ги користат тие делови од насловната.',
      en: 'A screen reader says “link” or “image” without saying where it leads or what it shows, so blind and low-vision people cannot use those parts of the home page.',
    },
  },
}
