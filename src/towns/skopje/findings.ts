/**
 * What was found on the website of the City of Skopje, in Macedonian and English. First pass written on 18 Dec 2026 by an unattended run
 * (piece 12a) from the pages of skopje.gov.mk read that day (robots.txt: the site has none; the official gazette's separate address was read
 * only where its own robots.txt allows), seven documents downloaded from it (kept outside the project), the automatic checks of that day
 * (kit/audits/skopje-checks.json) and the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, severity.ts and cards.json use it. NOT reviewed by a person.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

export const U = {
  home: 'https://skopje.gov.mk/',
  homeEn: 'https://skopje.gov.mk/en_us/',
  budget: 'https://skopje.gov.mk/mk/budzet/budzet/',
  annual: 'https://skopje.gov.mk/mk/budzet/godisni-smetki/',
  reports: 'https://skopje.gov.mk/mk/budzet/izvestai/',
  council: 'https://skopje.gov.mk/mk/skopje/sovet/',
  phones: 'https://skopje.gov.mk/mk/footer/povazni-telefoni/',
  faq: 'https://skopje.gov.mk/mk/naslovna/faq/',
  reportMk: 'https://skopje.gov.mk/mk/naslovna/prijavi-problem/',
  reportEn: 'https://skopje.gov.mk/en_us/naslovna/prijavi-problem/',
  youth: 'https://skopje.gov.mk/mk/vesti/2019/mladinska-karticka/',
  news: 'https://skopje.gov.mk/mk/vesti/',
  gazette: 'http://ipserver1.skopje.gov.mk/e-skopje/sluzben%20glasnik%20so%20konverzija.nsf',
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  contact: 'https://skopje.gov.mk/mk/kontakt/',
}

const pdf = { mk: 'документите преземени од сајтот и читани, 18.12.2026', en: 'documents downloaded from the site and read, 18 Dec 2026' }
const page = { mk: 'страницата проверена, 18.12.2026', en: 'page checked, 18 Dec 2026' }
const auto = { mk: 'автоматска проверка во прелистувач (axe-core 4.14.1), 18.12.2026', en: 'automatic check in a browser (axe-core 4.14.1), 18 Dec 2026' }
const head = { mk: 'проверка на адресите и заглавијата, 18.12.2026', en: 'check of addresses and headers, 18 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 18.12.2026', en: 'e-nabavki.gov.mk, 18 Dec 2026' }
const net = { mk: 'барањата на страницата во прелистувач, 18.12.2026', en: 'the page’s requests in a browser, 18 Dec 2026' }

export const FINDINGS: Findings = {
  areas: AREAS,
  coverage: { A: 'partial', B: 'partial', C: 'partial', D: 'not-yet', E: 'partial', F: 'partial', G: 'not-yet', H: 'partial', I: 'partial', J: 'partial', K: 'partial', L: 'not-yet', M: 'partial', N: 'partial' },
  scope: { mk: 'Сајтот на Град Скопје (skopje.gov.mk), седум документи од неа и националниот портал за набавки, проверени на 18.12.2026. Јавните претпријатија, културните установи и сајтовите што Градот ги поврзува (даноци, ГИС, животна средина) не се проверени; сајтовите на средните училишта се проверени на 20.12.2026 само за табелата за училиштата.', en: 'The website of the City of Skopje (skopje.gov.mk), seven documents from it and the national procurement portal, checked on 18 Dec 2026. The public companies, cultural institutions and the sites the City links to (taxes, GIS, environment) were not checked; the secondary schools’ sites were checked on 20 Dec 2026 for the schools table only.' },
  key: [],
  keyPhysical: [],
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 1
        { id: 1, station: 'budzet', kind: 'gap', source: pdf, href: U.budget, what: {
          mk: 'Буџетот на Градот за 2026 (66 страници) и три од четирите изменувања на буџетот за 2026 (60, 61 и 62 страници) се скенирани документи: на ниту една од страниците нема текст што се пребарува. Исто е и со буџетот за 2025 (66 страници). Изменувањето објавено во јуни 2026 („– 1“) не е проверено.',
          en: 'The City’s 2026 budget (66 pages) and three of the four amendments to it (60, 61 and 62 pages) are scanned documents: not one page has searchable text. The same is true of the 2025 budget (66 pages). The amendment published in June 2026 (“– 1”) was not checked.' } },
        // 2
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.annual, what: {
          mk: 'Годишната сметка на Буџетот на Градот за 2025 (47 страници), најновата на списокот, е скениран документ: на ниту една страница нема текст што се пребарува. Завршните сметки на страницата „Завршни сметки“ (361 датотека за разни органи и сметки, 19.12.2026) не се броени.',
          en: 'The annual account of the City’s budget for 2025 (47 pages), the newest on the list, is a scanned document: no page has searchable text. The final accounts on the “Final accounts” page (361 files for various bodies and accounts, 19 Dec 2026) were not counted.' } },
        // 3
        { id: 3, station: 'izvestaj', kind: 'mistake', source: pdf, href: U.reports, what: {
          mk: 'На страницата „Извештаи за извршување на буџет“ третиот извештај за 2026 е насловен „за период 01.01-31.09.2026“. Самиот извештај (22 страници) е за периодот 01.01 – 30.09.2026; во септември нема 31. ден.',
          en: 'On the page “Reports on budget execution” the third report for 2026 is titled “for the period 01.01-31.09.2026”. The report itself (22 pages) covers 01.01 – 30.09.2026; September has no 31st day.' } },
        // 4
        { id: 4, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'Националниот портал за набавки води 318 склучени договори на Град Скопје, вкупно околу 4.205 милиони денари (од јуни 2021 до декември 2026, речиси сите од 2023). Најголем дел се патишта (околу 1.451 милиони), јавни површини (884) и улично осветлување (554). Порталот означува 5 од нив, вредни околу 687 милиони денари, како раскинати (проверено на 24.12.2026); и тие се во збирот.',
          en: 'The national procurement portal lists 318 concluded contracts for the City of Skopje, about 4,205 million denars in all (dated June 2021 to December 2026, nearly all from 2023). The largest share is roads (about 1,451 million), public spaces (884) and street lighting (554). The portal marks 5 of them, worth about 687 million denars, as terminated (checked on 24 Dec 2026); they are included in the total.' } },
      ],
    },
    {
      id: 'decisions', title: { mk: 'Одлуки и Совет', en: 'Decisions and the Council' }, items: [
        // 5
        { id: 5, station: 'sovet', kind: 'gap', source: page, href: U.council, what: {
          mk: 'Страницата „Совет“ ги наведува членовите на Советот (45) за сегашниот и за претходните мандати, со службени е-адреси. Не најдовме на неа ниту на страниците во менито дневен ред, записник, одлуки или снимка од седница. Службениот гласник е на посебна адреса (наод 14).',
          en: 'The “Council” page lists the Council’s members (45) for the current and earlier terms, with official e-mail addresses. We found no agenda, minutes, decisions or recording of a session on it or on the pages in the menu. The official gazette is at a separate address (finding 14).' } },
        // 6
        { id: 6, station: 'izvestaj', kind: 'gap', source: page, href: U.home, what: {
          mk: 'Не најдовме број 112 на насловната. Ни предупредување за итен случај. Линкот „Поважни телефони“ на дното води до список што ги има 192, 193, 194 и 195, но не и 112.',
          en: 'We found no number 112 on the home page, and no emergency warning. The link “Important telephones” at the foot leads to a list with 192, 193, 194 and 195, but not 112.' } },
      ],
    },
    {
      id: 'services', title: { mk: 'Услуги', en: 'Services' }, items: [
        // 7
        { id: 7, station: 'izvestaj', kind: 'mistake', source: page, href: U.reportMk, what: {
          mk: 'На македонската верзија копчето „Пријави проблем“ на страницата „Граѓаните прашуваат“ не отвора ништо, а адресата /mk/naslovna/prijavi-problem/ одговара со „не е пронајдена“ (404). Англиската и албанската верзија имаат страница со формулар. На дното на македонската насловна линкот „Граѓанска иницијатива“ води до формулар на македонски на ГИС-порталот на Градот, каде што проблемот се опишува и се означува на карта; формуларот бара да се внесе код. Не е пополнет ниту испратен.',
          en: 'In the Macedonian version the “Report a problem” button on the “Citizens ask” page opens nothing, and the address /mk/naslovna/prijavi-problem/ answers “not found” (404). The English and Albanian versions have a page with a form. At the foot of the Macedonian home page the link “Граѓанска иницијатива” (Civic initiative) leads to a Macedonian form on the City’s GIS portal, where the problem is described and marked on a map; the form asks for a code to be typed in. It was not filled in or sent.' } },
        // 8
        { id: 8, station: 'izvestaj', kind: 'gap', source: page, href: U.reportEn, what: {
          mk: 'Формуларот за пријава на проблем (англиска и албанска верзија) бара име, презиме, телефон и е-пошта. На страницата не најдовме изјава за заштита на личните податоци: кој ги чува, зошто и колку.',
          en: 'The report-a-problem form (English and Albanian versions) asks for a name, surname, telephone and e-mail. On the page we found no personal-data notice: who holds the data, why and for how long.' } },
      ],
    },
    {
      id: 'websites', title: { mk: 'Сајтот', en: 'The website' }, items: [
        // 9
        { id: 9, kind: 'mistake', source: head, href: U.youth, what: {
          mk: 'Копчето „Младинска картичка“ на насловната води до страница што одговара со „не е пронајдена“ (404). Од 64-те линка до истиот сајт што ги проверивме на насловната, само овој не се отвора.',
          en: 'The “Youth Card” button on the home page leads to a page that answers “not found” (404). Of the 64 links to the same site we checked on the home page, this is the only one that does not open.' } },
        // 10
        { id: 10, kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'На насловната 13 од 32 слики немаат ознака alt, а уште 6 ја имаат празна, иако секоја е единствената содржина на линк, па не е украс. Автоматската проверка најде и 13 линка и едно копче без име што го чита читач на екран. Слепите и слабовидните посетители не можат да знаат каде води такво копче или линк.',
          en: 'On the home page 13 of 32 images have no alt attribute, and 6 more have an empty one, although each is the only content of a link, so none is decoration. The automatic check also found 13 links and one button with no name a screen reader can read. Blind and low-vision visitors cannot tell where such a button or link leads.' } },
        // 11
        { id: 11, kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'Автоматската проверка најде пропусти во пристапноста на сите пет тестирани страници (прекршени се 9 правила на насловната, 7 до 8 на другите), меѓу нив и критични (копче без име, слики без опис) и сериозни (контраст на боите, линкови без име).',
          en: 'The automatic check found accessibility-rule failures on all five pages tested (9 rules on the home page, 7 to 8 on the others), including critical ones (button with no name, images with no description) and serious ones (colour contrast, links with no name).' } },
        // 12
        { id: 12, kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'На ширина од телефон (375 пиксели) три од пет страници се пошироки од екранот: насловната (390), градоначалникот (388) и Советот (515). На сите пет страници ознаката за преглед ја оневозможува промената на големината.',
          en: 'At phone width (375 pixels) three of the five pages are wider than the screen: the home page (390), the mayor’s page (388) and the Council page (515). On all five pages the viewport tag blocks zooming.' } },
        // 13
        { id: 13, kind: 'mistake', source: net, href: U.news, what: {
          mk: 'Насловната пренесува 8,8 MB (54 барања). Страницата „Вести“ пренесува 35 MB (31 барање), по големина најмногу од петте тестирани страници.',
          en: 'The home page transfers 8.8 MB (54 requests). The “News” page transfers 35 MB (31 requests), the largest of the five pages tested.' } },
        // 14
        { id: 14, kind: 'mistake', source: head, href: U.gazette, what: {
          mk: 'Службениот гласник на Градот е на адреса што почнува со „http://“ (ipserver1.skopje.gov.mk), во страница со рамки. На насловната седум линка водат на четири „http://“ адреси: гласникот, „skopje.mk“ (туризам) и „nvo.skopje.gov.mk“. Безбедната „https://“ адреса за гласникот не ја отворивме: нејзиниот robots.txt не го дозволува.',
          en: 'The City’s official gazette is at an address that starts with “http://” (ipserver1.skopje.gov.mk), in a page of frames. On the home page seven links lead to four “http://” addresses: the gazette, “skopje.mk” (tourism) and “nvo.skopje.gov.mk”. We did not open a secure “https://” address for the gazette: its robots.txt does not allow it.' } },
        // 15
        { id: 15, kind: 'gap', source: head, href: U.home, what: {
          mk: 'Сајтот не праќа заштитни поставки (Strict-Transport-Security, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options). Прелистувачот не е упатен секогаш да користи безбеден линк.',
          en: 'The site sends no protective settings (Strict-Transport-Security, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options). The browser is not told to always use the secure connection.' } },
        // 16
        { id: 16, kind: 'gap', source: net, href: U.home, what: {
          mk: 'Насловната вчитува фонтови и код од надворешни мрежи (Google Fonts, Font Awesome, jQuery) без избор на посетителот. Не најдовме известување за колачиња ни линк до политика за приватност. Колачиња не се поставуваат пред изборот.',
          en: 'The home page loads fonts and code from outside networks (Google Fonts, Font Awesome, jQuery) before the visitor chooses. We found no cookie notice and no link to a privacy policy. No cookies were set before any choice.' } },
      ],
    },
    {
      // added 19 Dec 2026 by checks ACC-01, ACC-02 and ACC-05; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 17
        { id: 17, station: 'izvestaj', kind: 'gap', source: { mk: "пребарување на сајтот, по скрипта, 19.12.2026", en: "a search of the site, by a script, 19 Dec 2026" }, href: "https://skopje.gov.mk/", what: { mk: "На 19.12.2026 ги прегледавме линковите на насловната и пребаравме низ сајтот за „пристапност“, „pristapnost“ и „accessibility“. Не најдовме изјава за пристапност. Законот за пристапност бара секоја општина да објави изјава за пристапност: што на сајтот не е пристапно, зошто, каква замена има и каде да се пријави пречка.", en: "On 19 December 2026 we looked through the links on the home page and searched the site for “пристапност”, “pristapnost” and “accessibility”. We found no accessibility statement. The accessibility law requires every municipality to publish an accessibility statement: what on the site is not accessible, why, what alternative there is, and where to report a barrier." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 20
        { id: 20, station: "budzet", kind: "gap", source: { mk: "проверено на data.gov.mk, 22.12.2026", en: "checked on data.gov.mk, 22 Dec 2026" }, href: "https://data.gov.mk/mk/organization/rpad-ckonje", what: {
          mk: "На националниот портал data.gov.mk Градот има 14 збирки податоци. Според насловите, буџетот, имотот и планот за јавни набавки се за 2021 година. На сајтот на Градот страница со отворени податоци не најдовме. Проверено на 22.12.2026.",
          en: "On the national portal data.gov.mk the City has 14 datasets. By their titles, the budget, the property and the procurement plan are for 2021. No open-data page was found on the City’s own site. Checked on 22 December 2026." } },
        // 21
        { id: 21, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://skopje.gov.mk/mk/objavi/", what: {
          mk: "Годишните извештаи за слободен пристап до информации се објавени, и за 2025. Службеното лице за информации е наведено со име и е-пошта на страницата „Контакт“, под „Корисни контакти“, што се отвора со клик; полето за телефон е празно. Список на информации на прегледаните страници не најдовме. Проверено на 28.12.2026.",
          en: "The yearly reports on access to information are published, including the one for 2025. The information officer is named with an e-mail on the “Contact” page, under “Useful contacts” (“Корисни контакти”), which opens with a click; the telephone field is empty. We found no list of the information held on the pages read. Checked on 28 December 2026." } },
        // 22
        { id: 22, station: "izvestaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://skopje.gov.mk/mk/", what: {
          mk: "„Внатрешна контрола“ е формулар што бара име, телефон и број на документ. Не наведува тело надвор од Градот каде може да се пријави. Проверено на 22.12.2026.",
          en: "“Internal control” is a form that asks for a name, telephone and document number. It names no body outside the City where a report can be made. Checked on 22 December 2026." } },
        // 23
        { id: 23, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 22.12.2026", en: "checked on the schools’ websites, 22 Dec 2026" }, href: "https://skopje.gov.mk/mk/", what: {
          mk: "На 18 од 22 средни училишта на Градот не најдовме контакт за заштитено пријавување на прочитаните страници. Две го имаат, едно делумно, а едно не можеше да се прочита. Поединечно е во табелата за училиштата.",
          en: "At 18 of the City’s 22 secondary schools no contact for protected reporting was found on the pages read. Two have it, one in part, and one could not be read. Each one is in the schools table." } },
      ],
    },
  ],  walk: [], leftOut: [], ideas: [],
}
