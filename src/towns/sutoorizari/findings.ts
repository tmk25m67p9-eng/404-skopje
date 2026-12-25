/**
 * What was found on the website of the Municipality of Šuto Orizari, in Macedonian and English.
 * Sources: the pages of sutoorizari.gov.mk read on 18 Dec 2026 (through the site's own data interface and, for lists that load by script,
 * in a browser with pictures blocked); public documents downloaded that day for counting pages (docs/unattended/downloads/sutoorizari.csv,
 * not kept); an automatic check of the home page (axe-core, width, requests to other hosts, headers); the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, cards.json and the other files use it. A number is never reused.
 * No private individuals' names. NOT approved by a person: written by an unattended run on 18 Dec 2026. Marked reviewed on 19 Dec 2026 without being read.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const S = 'https://sutoorizari.gov.mk'
export const U = {
  home: `${S}/`,
  budget: `${S}/?page_id=4836`,
  finalAccounts: `${S}/?page_id=4898`,
  gazettes: `${S}/?page_id=5150`,
  quarterly: `${S}/?page_id=4902`,
  programmes: `${S}/?page_id=4900`,
  contact: `${S}/?page_id=4200`,
  sessions: `${S}/?page_id=4357`,
  sessionNotice: `${S}/?p=6443`,
  calendar: `${S}/?page_id=4151`,
  structure: `${S}/?page_id=4390`,
  meetings: `${S}/?page_id=4153`,
  english: `${S}/?page_id=3998`,
  sample: `${S}/?page_id=2`,
  contactUs: `${S}/?page_id=3111`,
  aboutUs: `${S}/?page_id=3104`,
  home3: `${S}/?page_id=2112`,
  statutePdf: `${S}/wp-content/uploads/2026/03/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A2-%D0%9D%D0%90-%D0%9E%D0%9F%D0%A8%D0%A2%D0%98%D0%9D%D0%90-2.pdf`,
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  httpHome: 'http://sutoorizari.gov.mk/',
}

const pdf = { mk: 'документите преземени од сајтот и бројани, 18.12.2026', en: 'documents downloaded from the site and counted, 18 Dec 2026' }
const page = { mk: 'проверено на страницата, 18.12.2026', en: 'checked on the page, 18 Dec 2026' }
const browser = { mk: 'проверено во прелистувач, 18.12.2026', en: 'checked in a browser, 18 Dec 2026' }
const auto = { mk: 'автоматска проверка во прелистувач (axe-core), 18.12.2026', en: 'automatic check in a browser (axe-core), 18 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 18.12.2026', en: 'e-nabavki.gov.mk, 18 Dec 2026' }
const headers = { mk: 'заглавија на одговорот на сајтот, 18.12.2026', en: 'the site’s response headers, 18 Dec 2026' }

export const FINDINGS: Findings = {
  scope: {
    mk: 'Сајтот на Општина Шуто Оризари (sutoorizari.gov.mk), проверен на 18 декември 2026. Секој наод има извор. Училиштата, градинката и јавното претпријатие не се читани на ова ниво.',
    en: 'The website of the Municipality of Šuto Orizari (sutoorizari.gov.mk), checked on 18 December 2026. Every finding has a source. The schools, the kindergarten and the public company were not read at this level.',
  },
  key: [], keyPhysical: [],
  areas: AREAS,
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 1
        { id: 1, station: 'budzet', kind: 'gap', source: pdf, href: U.budget, what: {
          mk: 'Од трите прочитани буџетски датотеки, само 5 страници, сите во вториот ребаланс за 2026, имаат текст што се пребарува со кирилица. Буџетот за 2026 (72 страници) е скениран: ниту една страница нема текст. Вториот ребаланс за 2026 (83 страници) има 78 страници без текст и 5 со текст. Буџетот за 2025 (32 страници) има 3 слики и 29 страници со текст само со латинични кодови од стар фонт („BILANS NA RASHODI“). На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'Of the three budget files read, only 5 pages, all in the second 2026 revision, have text that a Cyrillic search can find. The 2026 budget (72 pages) is a scan: no page has text. The second 2026 revision (83 pages) has 78 pages with no text and 5 with text. The 2025 budget (32 pages) has 3 pictures and 29 pages with text only as Latin codes from an old font (“BILANS NA RASHODI”). On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        // 2
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.finalAccounts, what: {
          mk: 'Завршната сметка за 2025 (73 страници) нема пребарлив текст на кирилица: 3 страници се читливи, а 70 имаат текст само со латинични кодови од стар фонт („BILANS NA PRIHODI PO ZAVR{NA SMETKA“). На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The 2025 final account (73 pages) has no text that a Cyrillic search can find: 3 pages are readable and 70 hold text only as Latin codes from an old font (“BILANS NA PRIHODI PO ZAVR{NA SMETKA”). On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        // 3
        { id: 3, station: 'sovet', kind: 'gap', source: pdf, href: U.gazettes, what: {
          mk: 'Од две прочитани изданија на службениот гласник за 2026, она за октомври (202 страници) има 96 страници што се слики без текст, а бројот 09 (6 страници, објавен во јули) има една. Вкупно 97 од 208 страници (47 %) не може да се пребараат.',
          en: 'Of two 2026 gazette issues read, the October issue (202 pages) has 96 pages that are pictures with no text, and issue 09 (6 pages, published in July) has one. In all, 97 of 208 pages (47%) cannot be searched.' } },
        // 4
        { id: 4, station: 'sovet', kind: 'gap', source: pdf, href: U.statutePdf, what: {
          mk: 'Статутот на општината, поврзан од насловната страница како PDF, има 19 страници и ниту една нема текст: сето е скенирано. Деловникот на Советот не е читан.',
          en: 'The municipality’s Statute, linked from the home page as a PDF, has 19 pages and none has text: it is all a scan. The Council’s rules of procedure were not read.' } },
        // 5
        { id: 5, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Двата прочитани квартални извештаи (првиот квартал 2026 и четвртиот квартал 2025) имаат по 4 страници и сите 8 се слики без текст. Најновиот објавен е за првиот квартал 2026 (6 јуни 2026); за вториот и третиот квартал не најдовме извештај на страницата.',
          en: 'The two quarterly reports read (first quarter 2026 and fourth quarter 2025) have 4 pages each and all 8 are pictures with no text. The newest listed is for the first quarter of 2026 (6 June 2026); we found no report for the second or third quarter on the page.' } },
        // 6
        { id: 6, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'На националниот портал за јавни набавки Општина Шуто Оризари има 105 склучени договори со вкупна вредност околу 445 милиони денари; најголемиот дел (околу 242 милиони) е за патишта. Порталот означува еден од нив, вреден околу 2 милиона денари, како раскинат (проверено на 24.12.2026); и тој е во збирот.',
          en: 'On the national procurement portal the Municipality of Šuto Orizari has 105 concluded contracts worth about 445 million denars in all; the largest part (about 242 million) is for roads. The portal marks one of them, worth about 2 million denars, as terminated (checked on 24 Dec 2026); it is included in the total.' } },
      ],
    },
    {
      id: 'website', title: { mk: 'Сајтот', en: 'The website' }, items: [
        // 7
        { id: 7, station: 'izvestaj', kind: 'gap', source: browser, href: U.home, what: {
          mk: 'На насловната 9 од 15 слики немаат опис (alt), а 9 линкови немаат име. Од 673 слики во библиотеката на сајтот, 672 имаат празен опис. „Календар на културни настани“ и „Структура“ (организациска шема) се по една слика со празен опис: содржината ја има само како слика.',
          en: 'On the home page 9 of 15 pictures have no description (alt) and 9 links have no name. Of the 673 pictures in the site’s media library, 672 have an empty description. “Calendar of cultural events” and “Structure” (the organisation chart) are each a single picture with an empty description: the content exists only as a picture.' } },
        // 8
        { id: 8, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'Насловната страница не ги поминува автоматските правила за пристапност: 7 правила паѓаат, меѓу нив три „сериозни“ (премалку контраст на 14 места, рамка без име, линкови без име). Тестирана е само насловната.',
          en: 'The home page does not pass the automatic accessibility rules: 7 rules fail, three of them “serious” (too little contrast in 14 places, a frame with no name, links with no name). Only the home page was tested.' } },
        // 9
        { id: 9, station: 'izvestaj', kind: 'gap', source: page, href: U.contactUs, what: {
          mk: '13 страници од шаблонот на сајтот се јавно отворени: „Sample Page“, „About us“, „Contact us“ (со адреса во Лос Анџелес) и „Home 2“ до „Home 10“ и „Home ads“. „Средби со граѓаните“ нема текст: има само галерија од 9 слики без опис.',
          en: '13 pages left over from the site template are publicly open: “Sample Page”, “About us”, “Contact us” (with a Los Angeles address) and “Home 2” to “Home 10” and “Home ads”. “Meetings with citizens” has no text: it holds only a gallery of 9 pictures with no description.' } },
        // 10
        { id: 10, station: 'izvestaj', kind: 'gap', source: browser, href: U.english, what: {
          mk: 'Англиската насловна страница („Home 1 – English“) е празна: покажува само наслов. Менито нуди јазик „en“, а албански и ромски не се нудат.',
          en: 'The English home page (“Home 1 – English”) is empty: it shows only a title. The site offers the language “en”; Albanian and Romani are not offered.' } },
        // 11
        { id: 11, station: 'izvestaj', kind: 'gap', source: headers, href: U.httpHome, what: {
          mk: 'Адресата http://sutoorizari.gov.mk/ ја отвора насловната без безбеден линк и без пренасочување кон https://. Насловната има и три линкови што почнуваат со http://.',
          en: 'The address http://sutoorizari.gov.mk/ opens the home page with no secure connection and no redirect to https://. The home page also has three links that start with http://.' } },
        // 12
        { id: 12, station: 'izvestaj', kind: 'gap', source: headers, href: U.home, what: {
          mk: 'Одговорот на сајтот нема заглавие Strict-Transport-Security (HSTS), ниту X-Frame-Options, X-Content-Type-Options и Referrer-Policy. Заглавие Content-Security-Policy има.',
          en: 'The site’s response has no Strict-Transport-Security (HSTS) header, nor X-Frame-Options, X-Content-Type-Options or Referrer-Policy. A Content-Security-Policy header is present.' } },
        // 13
        { id: 13, station: 'izvestaj', kind: 'gap', source: browser, href: U.home, what: {
          mk: 'Насловната страница при прво отворање пренесува од 3,5 до 4,0 MB (две мерења) во околу 100 барања, повеќе од 3 MB.',
          en: 'On a first visit the home page transfers 3.5 to 4.0 MB (two measurements) in about 100 requests, more than 3 MB.' } },
        // 14
        { id: 14, station: 'izvestaj', kind: 'gap', source: browser, href: U.home, what: {
          mk: 'Насловната, при прва посета и пред каков било избор, праќа барања до шест надворешни адреси, меѓу кои Facebook (19 барања до facebook.com и fbcdn.net). Не најдовме банер за колачиња ниту линк до изјава за приватност.',
          en: 'The home page, on a first visit and before any choice, sends requests to six outside hosts, among them Facebook (19 requests to facebook.com and fbcdn.net). We found no cookie banner and no link to a privacy notice.' } },
        // 15
        { id: 15, station: 'izvestaj', kind: 'gap', source: page, href: U.contact, what: {
          mk: 'Страницата „Контакт“ дава за раководител на сектор адреса на yahoo.com, а за уште две лица адреси на gmail.com, меѓу нив и за службеното лице за слободен пристап до информации од јавен карактер, а не на доменот на општината.',
          en: 'The “Contact” page gives a yahoo.com address for a head of a department and gmail.com addresses for two more people, one of them the official for free access to public information, not an address on the municipality’s domain.' } },
      ],
    },
    {
      id: 'decisions', title: { mk: 'Одлуки', en: 'Decisions' }, items: [
        // 16
        { id: 16, station: 'sovet', kind: 'gap', source: page, href: U.sessions, what: {
          mk: 'Страницата „Седници“ има само четири документи од „25 седница/2020 година“ и последен пат е менувана на 3.2.2025. Покана за десеттата седница (22.10.2026) има само како вест; страница со дневен ред и материјали за седниците не најдовме.',
          en: 'The “Sessions” page holds only four documents from the “25th session / 2020” and was last changed on 3 Feb 2025. An invitation to the tenth session (22 Oct 2026) exists only as a news post; we found no page with agendas and materials for the sessions.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 17
        { id: 17, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: паѓачките менија не се отвораат со Enter, празно место или стрелка надолу; копчето Tab оди на следното име, па страниците во нив не се достапни преку менито. На линкот кон буџетски документ не се гледа дека е избрана. Пребарување и формулар не најдовме. Известување за колачиња не се појави.",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: the drop-down menus do not open with Enter, space or the down arrow; Tab moves to the next name, so the pages in them cannot be reached through the menu. A link to a budget document shows no focus. No search and no form was found. No cookie notice appeared." } },
      ],
    },
    {
      // added 19 Dec 2026 by checks ACC-01, ACC-02 and ACC-05; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 18
        { id: 18, station: 'izvestaj', kind: 'gap', source: { mk: "пребарување на сајтот, по скрипта, 19.12.2026", en: "a search of the site, by a script, 19 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: { mk: "На 19.12.2026 ги прегледавме линковите на насловната и ги пробавме адресите за пребарување за „пристапност“, „pristapnost“ и „accessibility“. Пребарување и список на страници на сајтот не најдовме. Не најдовме изјава за пристапност. Законот за пристапност бара секоја општина да објави изјава за пристапност: што на сајтот не е пристапно, зошто, каква замена има и каде да се пријави пречка.", en: "On 19 December 2026 we looked through the links on the home page and tried the search addresses for “пристапност”, “pristapnost” and “accessibility”. We found no search and no page list on the site. We found no accessibility statement. The accessibility law requires every municipality to publish an accessibility statement: what on the site is not accessible, why, what alternative there is, and where to report a barrier." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 29
        { id: 29, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/?page_id=6732", what: {
          mk: "На страницата „Отворени податоци“ пишува дека во моментов нема документи. Меѓу организациите на националниот портал data.gov.mk ја нема. Проверено на 22.12.2026.",
          en: "The “Open data” page says there are no documents at the moment. It is not among the organisations on the national portal data.gov.mk. Checked on 22 December 2026." } },
        // 30
        { id: 30, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "Десеттата седница на Советот е одржана на 22.10.2026, а на сајтот е најавена еден ден порано, на 21.10.2026. Свикана е на 15.10.2026.",
          en: "The 10th session of the Council was held on 22 October 2026, and the site announced it one day earlier, on 21 October 2026. It was called on 15 October 2026." } },
        // 31
        { id: 31, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/?page_id=4180", what: {
          mk: "Страницата со членовите на Советот наведува само имиња, без е-пошта или друг контакт. Проверено на 22.12.2026.",
          en: "The page of the Council’s members gives names only, with no e-mail or other contact. Checked on 22 December 2026." } },
        // 32
        { id: 32, station: "izvestaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/?page_id=6645", what: {
          mk: "Страниците за интегритет наведуваат овластено лице во општината и обрасци. На насловната има слика „Пријави корупција“ со бројот 080052222, но не пишува чиј е и сликата не води никаде. Проверено на 22.12.2026.",
          en: "The integrity pages give an authorised person at the municipality and forms. The home page has a picture “Report corruption” with the number 080052222, but it does not say whose it is, and the picture leads nowhere. Checked on 22 December 2026." } },
        // 33
        { id: 33, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/?page_id=6730", what: {
          mk: "Страницата за слободен пристап до информации има годишни извештаи до 2025 и обрасци, но не и список на информации што ги има општината. Службеното лице го нема таму; наведено е само на „Контакт“. Проверено на 22.12.2026.",
          en: "The page on free access to information has yearly reports up to 2025 and forms, but no list of the information the municipality holds. The information officer is not on it, only on “Contact”. Checked on 22 December 2026." } },
        // 34
        { id: 34, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 22.12.2026", en: "checked on the schools’ websites, 22 Dec 2026" }, href: "https://sugsshaipjusuf.edu.mk/", what: {
          mk: "На сајтот на СУГС „Шаип Јусуф“ не најдовме контакт за заштитено пријавување. Сајтови на другите училишта не најдовме. Проверено на 22.12.2026.",
          en: "On the site of the secondary school Shaip Jusuf no contact for protected reporting was found. No sites of the other schools were found. Checked on 22 December 2026." } },
        // 35
        { id: 35, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "Обрасците од областа на урбанизмот се 13 Word датотеки за преземање. Барање што се пополнува и испраќа преку интернет не најдовме, освен националниот систем за одобренија за градење. Дали мора да се донесат лично не е проверено.",
          en: "The urban-planning forms are 13 Word files to download. No request that is filled in and sent online was found, apart from the national building-permit system. Whether they must be brought in person was not checked." } },
        // 36
        { id: 36, station: "popravi", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "Страница или формулар за пријавување проблем во општината не најдовме во менито и на насловната. Проверено на 22.12.2026.",
          en: "No page or form for reporting a local problem was found in the menu or on the home page. Checked on 22 December 2026." } },
        // 37
        { id: 37, station: "izvestaj", kind: "gap", source: { mk: "проверено во прелистувач, по скрипта, 22.12.2026", en: "checked in a browser, by a script, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "На насловната страница не го најдовме бројот 112 за итни случаи, ни во текстот ни на сликите. Проверено во прелистувач на 22.12.2026.",
          en: "The emergency number 112 was not found on the home page, in the text or in the pictures. Checked in a browser on 22 December 2026." } },
        // 38
        { id: 38, station: "vesti", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://sutoorizari.gov.mk/", what: {
          mk: "Усвојувањето на буџетот за 2026 е објавено како вест на 26.12.2025. За вториот ребаланс, кој е на сајтот како датотека, објава не најдовме. Проверено на 22.12.2026.",
          en: "The adoption of the 2026 budget was posted as news on 26 December 2025. For the second revision, which is on the site as a file, no post was found. Checked on 22 December 2026." } },
      ],
    },
  ],
  walk: [], leftOut: [], ideas: [],
}
