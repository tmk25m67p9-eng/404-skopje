/**
 * What was found on the websites of the Municipality of Karpoš, in Macedonian and English. Reviewed by a person on 29 Nov 2026.
 * Sources: the pages of karpos.gov.mk and the addresses it links to, opened in a browser on 29 Nov 2026, the documents downloaded from it
 * that day, the automatic reading of the same day (kit/audits/karpos*.json) and the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); headlines.ts, severity.ts, priority.ts, classification.ts and certainty.json use it.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const K = 'https://karpos.gov.mk'
const p = (slug: string) => `${K}/${encodeURI(slug)}/`
const up = (file: string) => `${K}/wp-content/uploads/${encodeURI(file)}`
export const U = {
  corruption: p('пријави-корупција'),
  formsPage: p('формулари-copy'),
  invitation: 'https://karpos.gov.mk/%d0%bf%d0%be%d0%ba%d0%b0%d0%bd%d0%b0-%d0%b7%d0%b0-%d1%81%d0%b5%d0%b4%d0%bd%d0%b8%d1%86%d0%b0-%d0%bd%d0%b0-%d1%81%d0%be%d0%b2%d0%b5%d1%82-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0-40/',
  home: `${K}/`,
  contact: `${K}/contact/`,
  budget: p('буџет'),
  gazettes: p('службен-гласник'),
  budgetPdf: up('2017/08/Буџет-Општина-Карпош-2026.pdf'),
  report2025: up('2017/08/Годишен-извештај-2025.pdf'),
  statutePage: p('статут'),
  access: p('слободен-пристап-до-информации-2'),
  accessReport: up('2017/08/IMG_0001.jpg'),
  infoList: up('2017/08/lista-na-informacii.pdf'),
  agendas: p('дневни-редови-на-седници-на-совет-2024'),
  minutes: p('информации-записници-од-седници-на-со'),
  council: p('совет-2'),
  councillors: p('советници-2021-2025'),
  services: p('услуги'),
  board: p('огласна-табла'),
  empty: p('прирачници'),
  lorem: `${K}/41476-2/`,
  notFound: `${K}/?page_id=56303`,
  organigram: p('огранограм'),
  privacy: p('политика-на-приватност'),
  openness: 'https://metamorphosis.org.mk/indeks-na-otvorenost-2026-nema-znachaen-napredok-vo-otvorenosta-na-opshtinite-kon-svoite-gragani/',
  budgetNews: p('изгласан-третиот-ребаланс-на-буџетот'),
  gisPost: p('гис-платформата-за-карпош-повторно-до'),
  cardPost: p('брендирање-на-бизнисите-кои-се-дел-од-м'),
  archive: 'https://arhiva.karpos.gov.mk/',
  gis: 'http://217.16.84.66:6080/karposgis/',
  report: 'http://pp.e-uslugi.mk/kp/index.php',
  register: 'https://katastar.na.zagaduvaci.karpos.gov.mk/',
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  quarterly: p('квартални-извештаи-за-извршување-на-б'),
  quarterlyNews: p('усвоен-кварталниот-извештај-за-изврш-3'),
  schoolsPage: p('основни-училишта'),
  cityCompanies: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/',
  prolet: p('пролет'),
  videos: p('седници-на-совет-на-општина-карпош-на-youtube'),
}
export const SCH = {
  whistle: 'https://oouvojdancernodrinski.edu.mk/zastiteno-vnatresno-prijavuvanje/',
  officer: 'https://veraciriviritrena.edu.mk/informacii-od-javen-karakter/',
  officerNone: 'https://ooubratstvo.edu.mk/%D1%83%D1%87%D0%B8%D0%BB%D0%B8%D1%88%D0%BD%D0%B8-%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B8/',
  staff: 'https://ooubratstvo.edu.mk/%D0%B2%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%B5%D0%BD%D0%B8-2/',
  map: 'http://oouavrampisevski.edu.mk/%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82/',
  mailbox: 'https://ooubratstvo.edu.mk/%D0%BA%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82-2/',
  accounts: 'http://ooupetarpoparsov.edu.mk/finansiski_dokumenti',
  kindergartenWords: 'https://lazotrpovski.edu.mk/sloboden-pristap-do-informacii/',
  oldProgramme: 'http://ooupetarpoparsov.edu.mk/',
  a11y: 'https://www.ou-dimohdimov.edu.mk/',
  lang: 'https://ooubratstvo.edu.mk/',
  phone: 'https://www.raspeanamladost.mk/',
  http: 'http://ooujanamoskomenski.edu.mk/',
  scans: 'https://ooubratstvo.edu.mk/%D1%84%D0%B8%D0%BD%D0%B0%D0%BD%D1%81%D0%B8%D1%81%D0%BA%D0%B8-%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B8-2025/',
}

const brw = { mk: 'проверено во прелистувач, 29.11.2026', en: 'checked in a browser, 29 Nov 2026' }
const pdf = { mk: 'документите преземени и читани, 29.11.2026', en: 'documents downloaded and read, 29 Nov 2026' }
const link = { mk: 'проверка на линкови и адреси (DNS и прелистувач), 29.11.2026', en: 'link and address check (DNS and browser), 29 Nov 2026' }
const head = { mk: 'проверка на заглавија и DNS-записи, 29.11.2026', en: 'header and DNS record check, 29 Nov 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 24.12.2026', en: 'e-nabavki.gov.mk, 24 Dec 2026' }
const index = { mk: 'Фондација „Метаморфозис“, проверено 29.11.2026, објавено 25.9.2026', en: 'Metamorphosis Foundation, checked 29 Nov 2026, published 25 Sep 2026' }
const news = { mk: 'вест на општината и Службен гласник 19/2026, прочитани 29.11.2026', en: 'the municipality’s news post and Official Gazette 19/2026, read 29 Nov 2026' }

const qpage = { mk: 'страницата и датотеките проверени по назив, големина и датум, 29.11.2026', en: 'the page, and each file’s name, size and date, checked 29 Nov 2026' }
const qnews = { mk: 'вест на општината и Службен гласник 18/2026, прочитани 29.11.2026', en: 'the municipality’s news post and Official Gazette 18/2026, read 29 Nov 2026' }

const inst = { mk: 'страниците на општината и на Град Скопје и Excel-табелите за буџетот, 29.11.2026', en: 'the municipality’s and the City of Skopje’s pages and the budget’s Excel tables, 29 Nov 2026' }
const schoolRead = { mk: 'сајтовите на училиштата, прочитани во прелистувач (до 45 страници од секој), 29.11.2026', en: 'the school websites, checked in a browser (up to 45 pages of each), 29 Nov 2026' }

const schoolFiles = { mk: 'датотеките преземени од сајтовите на училиштата и читани, 29.11.2026', en: 'files downloaded from the school websites and read, 29 Nov 2026' }

// the full re-check of 24 December 2026
const now = { mk: 'проверено во прелистувач, 24.12.2026', en: 'checked in a browser, 24 Dec 2026' }
const nowLink = { mk: 'проверка на линкови и адреси (DNS и прелистувач), 24.12.2026', en: 'link and address check (DNS and browser), 24 Dec 2026' }
const nowAuto = { mk: 'автоматска проверка во прелистувач (axe-core), 24.12.2026', en: 'automatic check in a browser (axe-core), 24 Dec 2026' }
const nowHead = { mk: 'проверка на заглавија и DNS-записи, 24.12.2026', en: 'header and DNS record check, 24 Dec 2026' }
const nowVideo = { mk: 'секоја снимка проверена на YouTube без најава, 24.12.2026', en: 'each recording checked on YouTube without signing in, 24 Dec 2026' }
const nowSchoolAuto = { mk: 'автоматска проверка на сајтовите во прелистувач (axe-core, адреси), 24.12.2026', en: 'automatic check of the websites in a browser (axe-core, addresses), 24 Dec 2026' }
const pdfGazettes = { mk: 'документите преземени и читани, 29.11.2026; новиот бр. 12 на 24.12.2026', en: 'documents downloaded and read, 29 Nov 2026; the new no. 12 on 24 Dec 2026' }
const nowSchools = { mk: 'сајтовите на училиштата, прочитани на 24.12.2026; датотеките до кои водат, 29.11.2026', en: 'the school websites, read on 24 Dec 2026; the files they link to, 29 Nov 2026' }
const nowHome = { mk: 'сликите на насловната, проверени во прелистувач на 24.12.2026; библиотеката, автоматски прочитана преку јавниот API на 29.11.2026', en: 'the home page pictures, checked in a browser on 24 Dec 2026; the media library, read automatically through the public API on 29 Nov 2026' }

const shared = { mk: 'проверено во прелистувач и преку јавниот API на сајтот, 30.11.2026', en: 'checked in a browser and through the site’s public API, 30 Nov 2026' }

export const FINDINGS: Findings = {
  areas: AREAS,
  // how far the yardstick (docs/BENCHMARK.md) has been run: emergencies (M) only as far as the home pages
  coverage: { A: 'tested', B: 'tested', C: 'partial', D: 'partial', E: 'partial', F: 'partial', G: 'partial', H: 'tested', I: 'tested', J: 'partial', K: 'tested', L: 'partial', M: 'partial', N: 'partial' },
  scope: {
    mk: 'Сајтот на Општина Карпош, регистарот на загадувачи, адресите до кои тие водат, сајтовите на десетте основни училишта и на градинките, преземени документи на општината и националниот портал за набавки. Секој наод има извор. Имиња на приватни лица не објавуваме.',
    en: 'The website of the Municipality of Karpoš, its register of polluters, the addresses they lead to, the websites of its ten primary schools and kindergartens, documents downloaded from the municipality and the national procurement portal. Every finding has a source. We don’t publish private individuals’ names.',
  },
  key: [],
  keyPhysical: [],
  withdrawn: [61], // the home-page banner picture shows 112 (19 Dec 2026)
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        { id: 1, station: 'sovet', kind: 'gap', source: pdfGazettes, href: U.gazettes, what: {
          mk: 'Од 19-те службени гласници за 2026 (1.681 страница), три може да се пребараат од почеток до крај (бр. 11, 14 и 15). Околу 1.450 страници не може да се пребараат на македонски: на околу 1.270 нема текст освен заглавието, а на околу 175 текстот е запишан со латинични кодови или погрешни букви. Во 12 броја може да се пребара само насловот на првата страница. Бројот 12 е објавен повторно на 15.12.2026: од неговите 143 страници може да се пребараат 86, заедно со првата, а на страниците од 90 до 143 само заглавието е текст, додека останатото е слика.',
          en: 'Of the 19 official gazettes of 2026 (1,681 pages), three can be searched from start to end (nos. 11, 14 and 15). About 1,450 pages cannot be searched in Macedonian: about 1,270 have no text apart from the page header, and on about 175 the text is stored as Latin codes or wrong letters. In 12 issues only the title on the first page can be searched. No. 12 was published again on 15 December 2026: 86 of its 143 pages can be searched, the first one included, and on pages 90 to 143 only the header is text while the rest is a picture.' } },
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.budgetPdf, what: {
          mk: 'Буџетот за 2026 (30 страници) е запишан со латинични кодови: на страницата стои „BILANS NA PRIHODI“ и „DANO^NI PRIHODI“. Пребарување за „приходи“, „расходи“ или „буџет“ не наоѓа ништо. Така се напишани и табелите на измените во гласниците. На страницата „Буџет“ има и табели во Excel. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The 2026 budget (30 pages) is stored as Latin codes: its pages read “BILANS NA PRIHODI” and “DANO^NI PRIHODI”. Searching it for the Macedonian words for revenue, expenditure or budget finds nothing. The tables of the revisions in the gazettes are written the same way. The Budget page also offers Excel tables. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        { id: 3, station: 'budzet', kind: 'gap', source: pdf, href: U.report2025, what: {
          mk: 'Годишниот извештај за извршување на буџетот и годишната сметка за 2025 (25 страници, 7,2 MB) не може да се пребара: на ниту една страница нема текст освен заглавието, па ништо не може да се копира или да го прочита читач на екран.',
          en: 'The annual report on carrying out the budget and the annual account for 2025 (25 pages, 7.2 MB) cannot be searched: no page has any text apart from its header, so nothing can be copied or read by a screen reader.' } },
        { id: 4, station: 'sovet', kind: 'gap', source: pdf, href: U.statutePage, what: {
          mk: 'Статутот на општината (29 страници) нема текст што може да се пребара, а Деловникот за работа на Советот (33 страници) има текст со погрешни букви. Ниту едниот не може да се пребара.',
          en: 'The municipality’s Statute (29 pages) has no text that can be searched, and the Council’s Rules of Procedure (33 pages) carry text with the wrong letters. Neither can be searched.' } },
        { id: 5, station: 'prashaj', kind: 'gap', source: pdf, href: U.infoList, what: {
          mk: 'Листата на информации од јавен карактер што се нуди на сајтот е усвоена во јануари 2019 (датотеката носи датум 13.10.2026). Скенирана е, а текстот во неа е со погрешни букви. Законот за слободен пристап до информации од јавен карактер, чл. 9, бара листата редовно да се ажурира.',
          en: 'The list of public information offered on the site is the one adopted in January 2019 (the file is dated 13 Oct 2026). It is a scan and its text has the wrong letters. The Law on Free Access to Public Information, Art. 9, asks for the list to be kept up to date.' } },
        { id: 6, station: 'prashaj', kind: 'gap', source: pdf, href: U.accessReport, what: {
          mk: 'Годишниот извештај за 2025 за барањата за информации е една фотографија (JPG), а оној за 2024 е страница без текст што може да се пребара. Според извештајот за 2025, примени се 73 барања и на сите 73 е одговорено позитивно.',
          en: 'The 2025 annual report on requests for information is a single picture (JPG), and the 2024 one is a page with no searchable text. According to the 2025 report, 73 requests were received and all 73 were answered positively.' } },
        { id: 7, station: 'budzet', kind: 'record', source: brw, href: U.budget, what: {
          mk: 'Страницата „Буџет“ нуди буџет и измени за 2026, табели во Excel и годишни извештаи со годишна сметка за 2023, 2024 и 2025.',
          en: 'The Budget page offers the 2026 budget and revisions, Excel tables, and annual reports with the annual account for 2023, 2024 and 2025.' } },
        { id: 8, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'Порталот за јавни набавки покажува 631 договор на општината од 9.3.2023 до 7.12.2026, вкупно околу 1.508 милиони денари како што ги покажува порталот. Десетте најголеми се околу 43 % од износот. Во предметот на ниту еден не се спомнува веб-страница или хостинг. Порталот означува 6 од нив, вредни околу 8,3 милиони денари, како раскинати (проверено на 24.12.2026); и тие се во збирот.',
          en: 'The procurement portal shows 631 contracts of the municipality from 9 Mar 2023 to 7 Dec 2026, about 1,508 million denars in total as the portal shows them. The ten biggest are about 43% of the amount. No subject mentions a website or hosting. The portal marks 6 of them, worth about 8.3 million denars, as terminated (checked on 24 Dec 2026); they are included in the total.' } },
      ],
    },
    {
      id: 'council', title: { mk: 'Совет', en: 'Council' }, items: [
        { id: 9, station: 'sovet', kind: 'gap', source: brw, href: U.agendas, what: {
          mk: 'Страниците што ги собираат документите од седниците запираат на 18. седница (28.9. и 1.10.2026): дневните редови, информациите и линковите до снимките. 19. седница (22.10) и 20. седница (6.11) се одржани; на тие страници ги нема, а поканите и вестите за нив се најдени меѓу вестите.',
          en: 'The pages that collect the council session documents stop at the 18th session (28 Sep and 1 Oct 2026): agendas, session summaries and links to recordings. The 19th (22 Oct) and 20th (6 Nov) sessions were held; those pages do not have them, and their invitations and reports were found among the news posts.' } },
        { id: 10, station: 'sovet', kind: 'gap', source: brw, href: U.minutes, what: {
          mk: 'Во списокот на записници нема записник од 14. седница (11.6.2026), а има од 13. и од 15.',
          en: 'The list of minutes has none for the 14th session (11 Jun 2026), while those for the 13th and 15th are there.' } },
        { id: 11, station: 'sovet', kind: 'mistake', source: brw, href: U.council, what: {
          mk: 'Страницата „Совет“ пишува дека Советот има 23 членови. Записникот од 17. седница (27.8.2026) брои 27 членови, а страницата со советници наведува 27 службени адреси.',
          en: 'The Council page says the Council has 23 members. The minutes of the 17th session (27 Aug 2026) count 27 members, and the councillors’ page lists 27 official addresses.' } },
        { id: 12, station: 'sovet', kind: 'record', source: pdf, href: U.minutes, what: {
          mk: 'Записниците од 17. (34 страници) и 18. седница (74 страници) се пребарливи на сите страници. Има и страница со линкови до снимките од седниците.',
          en: 'The minutes of the 17th (34 pages) and 18th (74 pages) sessions can be searched on every page. There is also a page of links to recordings of the sessions.' } },
        { id: 13, station: 'prashaj', kind: 'record', source: brw, href: U.councillors, what: {
          mk: 'Страницата со советници наведува службена адреса на домен karpos.gov.mk за сите 27, без приватни сандачиња.',
          en: 'The councillors’ page lists an official address on the karpos.gov.mk domain for all 27, with no private mailboxes.' } },
      ],
    },
    {
      id: 'links', title: { mk: 'Линкови и страници', en: 'Links and pages' }, items: [
        { id: 14, station: 'izvestaj', kind: 'mistake', source: brw, href: U.contact, what: {
          mk: 'На страницата „Контакт“, наместо формуларот за порака стои неговиот код: [caldera_form id=…]. Телефоните, адресата и е-поштата се на страницата.',
          en: 'On the Contact page, the message form is replaced by its code: [caldera_form id=…]. The telephone numbers, address and e-mail are on the page.' } },
        { id: 15, station: 'izvestaj', kind: 'mistake', source: nowLink, href: U.home, what: {
          mk: 'Три банери на насловната не водат до страница: shareworkspaceskopje.mk не постои; анкетата за ЛЕАП завршува на „датотеката не постои“; кај банерот за адреналинскиот парк прелистувачот предупредува за безбедносен сертификат. Банерите за отпад и за инспекторат, што на 29.11.2026 не водеа никаде, сега отвораат страници.',
          en: 'Three banners on the home page do not reach a page: shareworkspaceskopje.mk does not exist; the environment-plan survey ends at “the file does not exist”; and on the adventure-park banner the browser warns about the security certificate. The banners on waste and on the inspectorate, which led nowhere on 29 Nov 2026, now open pages.' } },
        { id: 16, station: 'izvestaj', kind: 'mistake', source: link, href: U.cardPost, what: {
          mk: 'Банерот „Моја картичка“ на насловната и линкот на страницата „Услуги“ водат до mojkarpos.mk. Името е регистрирано, но не води до ниеден сајт: за него нема запис за адреса. Вести на општината од 2019 ја претставуваат картичката „Мој Карпош – моја картичка“ како нејзин проект, со таа адреса.',
          en: 'The “My card” banner on the home page and the link on the Services page lead to mojkarpos.mk. The name is registered but leads to no website: it has no address record. The municipality’s news posts of 2019 present the “My Karpoš – My Card” discount card as its project, with that address.' } },
        { id: 17, station: 'popravi', kind: 'mistake', source: link, href: U.gis, what: {
          mk: 'Картографскиот портал (ГИС) и „Објекти од интерес“, до кои водат банери на насловната, не одговорија при неколку обиди рано наутро во недела, 29.11.2026, ни автоматски ни рачно во прелистувач. Вест на општината од 2020 го претставува порталот како нејзин, а порталот за набавки покажува договори за надградба и одржување на општинскиот географски информациски систем во 2023, 2024 и 2025.',
          en: 'The map portal (GIS) and “Places of interest”, which home page banners lead to, did not answer in several tries early on Sunday 29 Nov 2026, by program and by hand in a browser. A 2020 news post of the municipality presents the portal as its own, and the procurement portal shows contracts for upgrading and maintaining the municipality’s geographic information system in 2023, 2024 and 2025.' } },
        { id: 18, station: 'popravi', kind: 'mistake', source: link, href: U.services, what: {
          mk: 'Од страницата „Услуги“, линкот „Пријави проблем“ (pp.e-uslugi.mk) не одговори, ни автоматски ни рачно во прелистувач, а адресата зад „Пријави.мк“ (mk.prijavi.mk) не се разреши. Така беше на 29.11 и на 24.12.2026.',
          en: 'On the Services page, the “Report a problem” link (pp.e-uslugi.mk) did not answer, by program or by hand in a browser, and the address behind “Prijavi.mk” (mk.prijavi.mk) did not resolve. It was so on 29 Nov and on 24 Dec 2026.' } },
        { id: 19, station: 'izvestaj', kind: 'mistake', source: link, href: U.archive, what: {
          mk: 'Линкот „Архива“ на врвот на секоја страница води до arhiva.karpos.gov.mk. Преку https сертификатот е истечен на 9.11.2026 и прелистувачот запира со предупредување, а преку http, отворена рачно во прелистувач, страницата одговара со грешка 503.',
          en: 'The “Archive” link at the top of every page leads to arhiva.karpos.gov.mk. Over https its certificate expired on 9 Nov 2026 and the browser stops with a warning; over http the page, opened by hand in a browser, answers with error 503.' } },
        { id: 20, station: 'vesti', kind: 'gap', source: brw, href: U.board, what: {
          mk: 'Најновиот запис на „Огласна табла“, до која води страницата „Услуги“, носи датум 30.1.2025. Понови јавни повици има на друга страница, „Јавни повици 2026“.',
          en: 'The newest entry on the “Notice board”, linked from the Services page, is dated 30 Jan 2025. Newer public calls are on another page, “Public calls 2026”.' } },
        { id: 21, station: 'izvestaj', kind: 'gap', source: brw, href: U.empty, what: {
          mk: 'Пет страници покажуваат само наслов или ништо: „Спортски училишни лиги“ 2026/2027 и 2025/2026 (до кои води менито), „Прирачници“, „Материјали за советниците“ и „Мапа на Карпош“.',
          en: 'Five pages show only a title or nothing: the school sports leagues for 2026/27 and 2025/26 (linked from the menu), “Manuals”, “Materials for councillors” and “Map of Karpoš”.' } },
        { id: 22, station: 'izvestaj', kind: 'mistake', source: brw, href: U.lorem, what: {
          mk: 'Јавно се достапни остатоци: страница со шаблонски текст „Lorem ipsum“ и код за видео, страница „caldera“ само со код на формулар и стара копија на насловната што прикажува кодови како [vc_row].',
          en: 'Left-over pages are public: one with “Lorem ipsum” template text and a video code, a page “caldera” with only a form’s code, and an old copy of the home page that shows codes such as [vc_row].' } },
        { id: 23, station: 'izvestaj', kind: 'mistake', source: link, href: U.notFound, what: {
          mk: 'Еден линк на насловната кон истиот сајт завршува со „Страницата не е пронајдена“ (?page_id=56303).',
          en: 'One link on the home page to the same site ends at “Page not found” (?page_id=56303).' } },
        { id: 24, station: 'prashaj', kind: 'mistake', source: brw, href: U.access, what: {
          mk: 'На страницата за информации од јавен карактер, адресата на е-пошта на едно од трите службени лица е поставена како веб-адреса („http://…“), па со клик не се отвора порака.',
          en: 'On the page about public information, the e-mail address of one of the three information officers is set up as a web address (“http://…”), so clicking it does not start a message.' } },
        { id: 25, station: 'izvestaj', kind: 'gap', source: brw, href: U.organigram, what: {
          mk: 'Страницата „Органограм“ прикажува слика од шемата, поставена во декември 2020, и датотека за преземање чие име покажува 2016 година (Organogram-2016-2.pdf).',
          en: 'The organisation chart page shows a picture of the chart, uploaded in December 2020, and a download whose name points to 2016 (Organogram-2016-2.pdf).' } },
      ],
    },
    {
      id: 'access', title: { mk: 'Пристапност', en: 'Accessibility' }, items: [
        { id: 26, station: 'izvestaj', kind: 'mistake', source: nowHome, href: U.home, what: {
          mk: 'На насловната 7 од 104 слики немаат опис, а на 22.12.2026 ги имаше 76. Банерите сега имаат описи. Без опис остануваат три слики-линкови („SL-030320-28610-32…“), а 16 слики од галеријата имаат имиња што не кажуваат ништо, на пример „DSCF4509“ или „5“. Во библиотеката, прочитана на 29.11.2026, 26.824 од 27.760 слики немаа опис, меѓу прочитаните 30.073 од 45.464 датотеки; постарите датотеки оттогаш речиси не се менувани.',
          en: 'On the home page 7 of 104 images have no description, down from 76 on 22 Dec 2026. The banners now have descriptions. Three picture links still have none (“SL-030320-28610-32…”), and 16 gallery pictures have names that say nothing, such as “DSCF4509” or “5”. In the media library, read on 29 Nov 2026, 26,824 of 27,760 images had no description, among the 30,073 of 45,464 files read; the older files have hardly been edited since.' } },
        { id: 27, station: 'izvestaj', kind: 'mistake', source: nowAuto, href: U.home, what: {
          mk: 'Ниту една од петте тестирани страници на општинскиот сајт не ги исполнува сите автоматски правила за пристапност (axe-core): секоја не исполнува 2 или 3, а на 29.11.2026 беа меѓу 6 и 8. Остануваат главно редоследот на насловите и содржина надвор од означените делови на страницата; на страницата „Симболи“ копче со слика нема опис. Линкови без име и слаб контраст повеќе не се најдени.',
          en: 'None of the five pages tested on the municipality’s site passes all the automatic accessibility rules (axe-core): each fails 2 or 3, down from between 6 and 8 on 29 Nov 2026. What remains is mainly the order of headings and content outside the marked parts of the page; on the “Симболи” (Symbols) page a picture button has no description. Links with no name and weak contrast are no longer found.' } },
        { id: 28, station: 'izvestaj', kind: 'mistake', source: brw, href: U.notFound, what: {
          mk: 'Делови од македонскиот сајт се на англиски: формуларот за известувања во подножјето бара „Name“ и „Email“, а страницата за непостоечка адреса пишува „Oops! That page can’t be found.“',
          en: 'Parts of the Macedonian site are in English: the sign-up form at the foot asks for “Name” and “Email”, and the page for a missing address says “Oops! That page can’t be found.”' } },
      ],
    },
    {
      id: 'privacy', title: { mk: 'Приватност и безбедност', en: 'Privacy and security' }, items: [
        { id: 29, station: 'izvestaj', kind: 'gap', source: now, href: U.home, what: {
          mk: 'Пред посетителот да избере, насловната вчитува фонтови од Google (fonts.googleapis.com и fonts.gstatic.com), па прелистувачот се поврзува со надворешна мрежа. Колачиња пред изборот веќе не се поставуваат, а известувањето нуди и „Само неопходни“. На 29.11.2026 насловната поставуваше колачиња од youtube.com и се поврзуваше со 11 надворешни адреси.',
          en: 'Before the visitor chooses, the home page loads fonts from Google (fonts.googleapis.com and fonts.gstatic.com), so the browser contacts an outside network. Cookies are no longer set before the choice, and the notice also offers “necessary only”. On 29 Nov 2026 the home page set cookies from youtube.com and contacted 11 outside addresses.' } },
        { id: 30, station: 'izvestaj', kind: 'gap', source: now, href: U.privacy, what: {
          mk: '„Политика на приватност“ е една реченица: податоците нема да бидат злоупотребени, објавени или споделени. Не кажува зошто се собираат податоците и врз која основа, колку долго се чуваат, ниту кои права ги имате. Контактот на офицерот за заштита на личните податоци е на друга страница. Од декември 2026 има и посебна „Политика за колачиња“, со видовите колачиња, надворешните услуги и колку траат.',
          en: 'The “Privacy policy” is one sentence: data will not be misused, published or shared. It does not say why data is collected and on what basis, how long it is kept, or what rights you have. The data protection officer’s contact is on another page. Since December 2026 there is also a separate cookie policy, with the kinds of cookies, the outside services and how long they last.' } },
        { id: 31, station: 'izvestaj', kind: 'gap', source: nowHead, href: U.home, what: {
          mk: 'karpos.gov.mk сега го испраќа заштитното заглавие Strict-Transport-Security, но не и Content-Security-Policy. Регистарот на загадувачи не испраќа ниту едно од двете. Правилото против лажни пораки за доменот (DMARC) само следи (p=none).',
          en: 'karpos.gov.mk now sends the protective header Strict-Transport-Security, but not Content-Security-Policy. The register of polluters sends neither. The domain’s rule against forged e-mail (DMARC) only monitors (p=none).' } },
        { id: 32, station: 'izvestaj', kind: 'gap', source: head, href: U.register, what: {
          mk: 'Регистарот на загадувачи објавува дека работи на PHP 7.4.33. Таа верзија не добива безбедносни поправки од ноември 2022.',
          en: 'The register of polluters announces that it runs on PHP 7.4.33. That version has had no security fixes since November 2022.' } },
        { id: 33, station: 'prashaj', kind: 'record', source: index, href: U.openness, what: {
          mk: 'Во Индексот на отвореност 2026 на фондацијата „Метаморфозис“ и Рурална коалиција, Карпош има 64 %. Просекот на 81 единица на локална самоуправа е 39 %. Индексот мери, меѓу другото, што е објавено на веб-страницата и дали се одговара на барања за информации.',
          en: 'In the 2026 Openness Index of the Metamorphosis Foundation and the Rural Coalition, Karpoš scores 64%. The average of the 81 local governments is 39%. The index measures, among other things, what is published on the website and whether requests for information are answered.' } },
      ],
    },
    {
      // added after the first draft; at the end, so that no earlier finding changes its number
      id: 'budget-news', title: { mk: 'Вести за буџетот', en: 'Budget news' }, items: [
        { id: 34, station: 'budzet', kind: 'mistake', source: news, href: U.budgetNews, what: {
          mk: 'Веста од 6.11.2026 за третата измена на буџетот пишува дека вкупниот износ донекаде се намалува, бидејќи средствата доделени од Владата се помали за 67.315 денари. Износите во самата вест и во Службен гласник 19/2026 растат: од 2.213.425.333 на 2.213.758.018 денари, за 332.685 денари.',
          en: 'The news post of 6 Nov 2026 on the third budget revision says the total goes down somewhat, because funds allocated by the Government are 67,315 denars lower. The totals in the post itself and in Official Gazette 19/2026 go up: from 2,213,425,333 to 2,213,758,018 denars, by 332,685 denars.' } },
      ],
    },
    {
      // full depth, 29 Nov 2026 (second reading): added after the reviewed findings, so that none of them changes its number
      id: 'quarterly', title: { mk: 'Квартални извештаи', en: 'Quarterly reports' }, items: [
        { id: 35, station: 'budzet', kind: 'gap', source: qpage, href: U.quarterly, what: {
          mk: 'Кварталниот извештај за буџетот од 1.1. до 30.9.2026, што Советот го усвои на 22.10.2026, е отпечатен во Службен гласник 18/2026 (26.10), со латинични кодови. На страницата „Квартални извештаи“ последен е полугодишниот извештај (до 30.6.2026), а ни на неа ни на страницата „Буџет“ не го најдовме новиот.',
          en: 'The quarterly budget report for 1 Jan to 30 Sep 2026, which the Council adopted on 22 Oct 2026, is printed in Official Gazette 18/2026 (26 Oct), with its text stored as Latin codes. On the “Quarterly reports” page the latest is the half-year report (to 30 June 2026), and the new one was not found there or on the Budget page.' } },
        { id: 36, station: 'budzet', kind: 'mistake', source: qnews, href: U.quarterlyNews, what: {
          mk: 'Веста од 22.10.2026 за третиот квартал наведува 1.377.715.599 денари како планирани приходи и 548.496.348 денари како нивна реализација „за вториот квартал“. Во извештајот отпечатен во Службен гласник 18/2026, тоа се планот и реализацијата на приходите од основниот буџет на општината од 1.1 до 30.9.2026, а не за вториот квартал. Првата реченица на веста, за вкупните приходи (1.123.678.929 денари реализирани), се совпаѓа со извештајот.',
          en: 'The news post of 22 Oct 2026 on the third quarter gives 1,377,715,599 denars as planned income and 548,496,348 denars as the amount received “for the second quarter”. In the report printed in Official Gazette 18/2026, those are the planned and actual income of the municipality’s main budget from 1 Jan to 30 Sep 2026, not for the second quarter. The post’s first sentence, on total income (1,123,678,929 denars received), matches the report.' } },
        { id: 37, station: 'budzet', kind: 'gap', source: qpage, href: U.quarterly, what: {
          mk: 'Во списокот на квартални извештаи од 2022 има само за првиот и за деветте месеци, од 2019 само еден за целата година, а од 2016 до 2018 нема ниту еден. Трите линка за 2015 водат до Dropbox адреси што враќаат „не постои“ (404).',
          en: 'In the list of quarterly reports, 2022 has only the first quarter and the nine months, 2019 only one report for the whole year, and 2016 to 2018 none. The three links for 2015 lead to Dropbox addresses that answer “does not exist” (404).' } },
        { id: 38, station: 'budzet', kind: 'record', source: qpage, href: U.quarterly, what: {
          mk: 'На страницата „Квартални извештаи“ се отвораат извештаите за сите четири периоди од 2023, 2024 и 2025 година и за првите два од 2026.',
          en: 'The “Quarterly reports” page offers reports that open for all four periods of 2023, 2024 and 2025 and the first two of 2026.' } },
      ],
    },
    {
      id: 'institutions', title: { mk: 'Општински установи и снимки', en: 'Municipal institutions and recordings' }, items: [
        { id: 39, station: 'budzet', kind: 'record', source: inst, href: U.schoolsPage, what: {
          mk: 'Страниците на општината наведуваат десет основни училишта и четири детски градинки како нејзини. По третата измена на буџетот за 2026, за основно образование се планирани 573.421.000 денари и 168.545.491 за градежни проекти во училиштата, а за градинките 276.465.000 и 260.230.332 денари. Сопствено јавно претпријатие на општината не најдовме; страницата на Град Скопје ги наведува претпријатијата за вода, комунална хигиена, улици, паркови и бездомни кучиња како свои.',
          en: 'The municipality’s pages list ten primary schools and four kindergartens as its own. After the third revision of the 2026 budget, 573,421,000 denars are planned for primary education and 168,545,491 for building work at schools, and 276,465,000 and 260,230,332 denars for kindergartens. No public company of the municipality’s own was found; the City of Skopje’s page lists the companies for water, public cleaning, streets, parks and stray dogs as its own.' } },
        { id: 40, station: 'izvestaj', kind: 'mistake', source: link, href: U.prolet, what: {
          mk: 'Страницата на општината за градинката „Пролет“ упатува на www.gradinkaprolet.mk. Таа адреса не постои (не се разрешува), па градинката нема сајт што може да се отвори преку неа.',
          en: 'The municipality’s page about the “Prolet” kindergarten points to www.gradinkaprolet.mk. That address does not exist (it does not resolve), so no website of the kindergarten opens from there.' } },
        { id: 41, station: 'sovet', kind: 'record', source: now, href: U.videos, what: {
          mk: 'Една страница на општината наведува линкови до 69 снимки од седници на Советот на YouTube, од април 2023 до седницата на 10.12.2026.',
          en: 'One page of the municipality lists links to 69 recordings of Council sessions on YouTube, from April 2023 to the session of 10 Dec 2026.' } },
        { id: 42, station: 'izvestaj', kind: 'gap', source: schoolRead, href: U.schoolsPage, what: {
          mk: 'Законот за основното образование (чл. 130) бара резултатите од самоевалуацијата на училиштата да бидат и на веб-страницата на општината. На сајтот на општината не најдовме таква самоевалуација, ни по име на страница ни по име на датотека; на сајтовите на училиштата ги има.',
          en: 'The Law on Primary Education (Art. 130) asks for schools’ self-evaluation results to be on the municipality’s website too. None was found on the municipality’s site by page or file name; the schools’ own sites have them.' } },
      ],
    },
    {
      id: 'schools', title: { mk: 'Училишта и градинки', en: 'Schools and kindergartens' }, items: [
        { id: 43, station: 'prashaj', kind: 'mistake', source: schoolRead, href: SCH.whistle, what: {
          mk: 'На страницата за заштитено внатрешно пријавување на ООУ „Војдан Чернодрински“, на местото на овластеното лице стои образец: „Име Презиме“, телефон 070 000 000 и е-пошта primer@gmail.com.',
          en: 'On the protected reporting page of the “Vojdan Černodrinski” primary school, a template stands where the appointed person should be: “Name Surname”, telephone 070 000 000 and the e-mail primer@gmail.com (“primer” means “example”).' } },
        { id: 44, station: 'prashaj', kind: 'gap', source: schoolRead, href: U.schoolsPage, what: {
          mk: 'Од десетте основни училишта, контакт на лицето за заштитено внатрешно пријавување најдовме само на едно (ООУ „Вера Циривири Трена“). На другите девет не го најдовме, вклучувајќи ја страницата со образец од друг наод.',
          en: 'Of the ten primary schools, a contact for the person for protected internal reporting was found on one only (“Vera Ciriviri Trena”). It was not found on the other nine, counting the page with a template described in another finding.' } },
        { id: 45, station: 'prashaj', kind: 'gap', source: { mk: 'сајтовите на училиштата, прочитани на 29.11.2026 (до 45 страници од секој) и одново на 24.12.2026', en: 'the school websites, read on 29 Nov 2026 (up to 45 pages of each) and again on 24 Dec 2026' }, href: U.schoolsPage, what: {
          mk: 'На сајтовите на седум од десетте основни училишта не најдовме листа на информации од јавен карактер со кои располага училиштето. Другите три, „Вера Циривири Трена“, „Војдан Чернодрински“ и „Лазо Трповски“, имаат страница со список на информации и линкови; на неа не пишува кога е ажурирана. Законот за слободен пристап до информации од јавен карактер (чл. 9) бара листа што редовно се ажурира, а дозволува да се објави на интернет страница, на огласна табла или на друг начин.',
          en: 'On the websites of seven of the ten primary schools we found no list of the public information the school holds. The other three, “Vera Ciriviri Trena”, “Vojdan Černodrinski” and “Lazo Trpovski”, have a page with a list of information and links; it does not say when it was updated. The Law on Free Access to Public Information (Art. 9) asks for a list that is regularly updated, and allows it to be published on a website, on a notice board or in another way.' } },
        { id: 46, station: 'prashaj', kind: 'gap', source: schoolRead, href: SCH.officerNone, what: {
          mk: 'Од десетте основни училишта, службено лице за информации од јавен карактер со телефон и е-пошта најдовме на три, само име на едно, а на шест не најдовме лице.',
          en: 'Of the ten primary schools, an information officer with telephone and e-mail was found on three sites, a name only on one, and no officer on six.' } },
        { id: 47, station: 'izvestaj', kind: 'mistake', source: nowSchools, href: SCH.staff, what: {
          mk: 'Страницата за вработените е празна, само со наслов, кај ООУ „Братство“ („Вработени“) и ООУ „Аврам Писевски“ („Наставен кадар“).',
          en: 'The staff page is empty, showing only its heading, at the “Bratstvo” school (“Staff”) and at the “Avram Pisevski” school (“Teaching staff”).' } },
        { id: 48, station: 'vesti', kind: 'gap', source: schoolRead, href: SCH.oldProgramme, what: {
          mk: 'Годишна програма за учебната 2026/2027 најдовме на пет од десетте основни училишта. Најновата најдена е за 2025/2026 кај „Братство“, „Владо Тасевски“, „Димо Хаџи Димов“ и „Јан Амос Коменски“, а за 2024/2025 кај „Петар Поп Арсов“.',
          en: 'An annual programme for the 2026/27 school year was found at five of the ten primary schools. The newest found is for 2025/26 at “Bratstvo”, “Vlado Tasevski”, “Dimo Hadži Dimov” and “Jan Amos Komenski”, and for 2024/25 at “Petar Pop Arsov”.' } },
        { id: 49, station: 'budzet', kind: 'gap', source: nowSchools, href: SCH.accounts, what: {
          mk: 'Од десетте основни училишта, финансиски план најдовме само на едно, и тоа предлог: ООУ „Христијан Тодоровски Карпош“ во декември 2026 објави предлог-план на расходите за 2027. На другите девет не најдовме план; некои годишни програми и самоевалуации пишуваат дека план постои, а на страницата на „Петар Поп Арсов“ пишува дека нема објавени годишни буџети. Завршни сметки за 2025 најдовме на девет; кај едно најновите се за 2024.',
          en: 'Of the ten primary schools, we found a financial plan at one only, and it is a proposal: in December 2026 the “Hristijan Todorovski Karpoš” school published its proposed spending plan for 2027. We found none at the other nine; some annual programmes and self-evaluations say a plan exists, and the page of “Petar Pop Arsov” says no annual budgets are published. Final accounts for 2025 were found at nine; at one the newest are for 2024.' } },
        { id: 50, station: 'izvestaj', kind: 'mistake', source: brw, href: SCH.map, what: {
          mk: 'На страницата „Контакт“ на ООУ „Аврам Писевски“, картата пишува дека не може правилно да се вчита; под неа има формулар, без адреса и е-пошта.',
          en: 'On the contact page of the “Avram Pisevski” school, the map says it cannot load correctly; below it is a form, with no address or e-mail.' } },
        { id: 51, station: 'prashaj', kind: 'gap', source: schoolRead, href: SCH.mailbox, what: {
          mk: 'Како контакт на училиштето, на страницата за контакт или лична карта е дадено приватно сандаче (Gmail или Yahoo) кај „Братство“, „Вера Циривири Трена“, „Владо Тасевски“ (покрај службената), „Војдан Чернодрински“ и „Лазо Трповски“ (покрај службената). Службена адреса на schools.mk најдовме на некои од сајтовите.',
          en: 'A free private mailbox (Gmail or Yahoo) is given as the school’s contact, on its contact or profile page, at “Bratstvo”, “Vera Ciriviri Trena”, “Vlado Tasevski” (beside an official one), “Vojdan Černodrinski” and “Lazo Trpovski” (beside an official one). Official schools.mk addresses were found on some of the sites.' } },
        { id: 52, station: 'izvestaj', kind: 'mistake', source: brw, href: SCH.kindergartenWords, what: {
          mk: 'Страницата за слободен пристап до информации на ООУ „Лазо Трповски“ пишува дека информации може да се добијат од „градинката“, иако е страница на основно училиште.',
          en: 'The free access to information page of the “Lazo Trpovski” primary school says information can be obtained from “the kindergarten”.' } },
        { id: 53, station: 'izvestaj', kind: 'gap', source: nowSchoolAuto, href: SCH.a11y, what: {
          mk: 'Од десетте основни училишта и четирите градинки, автоматски тестиравме 47 страници на 11 сајтови: ниту една не ги исполнува сите правила за пристапност (axe-core); секоја не исполнува меѓу 2 и 14. Еден училишен сајт алатката не можеше да го тестира; за една градинка наведената адреса не постои, а за друга не е наведен сајт.',
          en: 'Of the ten primary schools and four kindergartens, 47 pages on 11 websites were tested automatically: none passes all the accessibility rules (axe-core); each fails between 2 and 14. The tool could not test one school’s site; for one kindergarten the listed address does not exist, and for another no website is listed.' } },
        { id: 54, station: 'izvestaj', kind: 'mistake', source: nowSchoolAuto, href: SCH.lang, what: {
          mk: 'Насловните на „Аврам Писевски“, „Братство“, „Димо Хаџи Димов“, „Јан Амос Коменски“, „Петар Поп Арсов“ и „Христијан Тодоровски Карпош“ се на македонски, но се означени како англиски, па читач на екран може да ги чита со англиски глас.',
          en: 'The home pages of “Avram Pisevski”, “Bratstvo”, “Dimo Hadži Dimov”, “Jan Amos Komenski”, “Petar Pop Arsov” and “Hristijan Todorovski Karpoš” are in Macedonian but marked as English, so a screen reader may read them with an English voice.' } },
        { id: 55, station: 'izvestaj', kind: 'mistake', source: nowSchoolAuto, href: SCH.phone, what: {
          mk: 'На телефон (ширина 375), насловните на градинката „Распеана младост“ (991) и на ООУ „Димо Хаџи Димов“ (1.032) се пошироки од екранот, па треба да се поместува настрана.',
          en: 'On a phone (375 wide), the home pages of the “Raspeana Mladost” kindergarten (991) and of the “Dimo Hadži Dimov” school (1,032) are wider than the screen, so they must be scrolled sideways.' } },
        { id: 56, station: 'izvestaj', kind: 'gap', source: nowSchoolAuto, href: SCH.http, what: {
          mk: 'Сајтовите на „Аврам Писевски“, „Јан Амос Коменски“ и „Петар Поп Арсов“ не пренасочуваат кон безбедна адреса (https): отворени преку http, остануваат на http.',
          en: 'The websites of “Avram Pisevski”, “Jan Amos Komenski” and “Petar Pop Arsov” do not redirect to a secure address (https): opened over http, they stay on http.' } },
      ],
    },
    {
      // added 29 Nov 2026 after permission to download the files; at the end, so that no earlier finding changes its number
      id: 'files', title: { mk: 'Датотеки и снимки', en: 'Files and recordings' }, items: [
        { id: 57, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Кварталните извештаи за 2023 до јуни 2026 речиси не може да се пребаруваат на македонски: од 470 страници во 14-те извештаи, 3 може; на 422 текстот е со латинични кодови или погрешни букви, а на 45 нема текст. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The quarterly reports for 2023 to June 2026 can hardly be searched in Macedonian: of the 470 pages in the 14 reports, 3 can; on 422 the text is in Latin codes or wrong letters, and 45 have no text. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        { id: 58, station: 'budzet', kind: 'gap', source: schoolFiles, href: SCH.scans, what: {
          mk: 'Отворените завршни сметки на ООУ „Братство“ (за 2024 и 2025) и на ООУ „Јан Амос Коменски“ се скенирани без текст, па ниту еден износ не може да се пребара, копира или да го прочита читач на екран.',
          en: 'The final accounts opened for the “Bratstvo” (2024 and 2025) and “Jan Amos Komenski” primary schools are scans with no text, so no amount can be searched, copied or read by a screen reader.' } },
        { id: 59, station: 'sovet', kind: 'mistake', source: nowVideo, href: U.videos, what: {
          mk: 'Четири од 69-те снимки од седници на Советот, до кои води страницата на општината, на YouTube се приватни: 28. седница (17.5.2023), вториот дел од 38. и 46. и 47. седница. Без пристап од сопственикот не може да се гледаат.',
          en: 'Four of the 69 Council session recordings that the municipality’s page links to are private on YouTube: the 28th session (17 May 2023), the second part of the 38th, and the 46th and 47th. Without access from the owner they cannot be watched.' } },
      ],
    },
    {
      // added 30 Nov 2026 from the questions shared by all towns (data/checklist.json); at the end, so that no earlier finding changes its number
      id: 'shared', title: { mk: 'Заеднички прашања', en: 'Shared questions' }, items: [
        { id: 60, station: 'prashaj', kind: 'gap', source: shared, href: U.corruption, what: {
          mk: 'Страницата „Пријави корупција“ наведува две лица во општината, едно за заштитено пријавување (внатрешно и надворешно) и едно за интегритет, со телефон и е-пошта. Не наведува ниту едно тело надвор од општината.',
          en: 'The “Report corruption” page names two people at the municipality, one for protected reporting (internal and external) and one for integrity, with telephone and e-mail. It names no body outside the municipality.' } },
        { id: 62, station: 'prashaj', kind: 'gap', source: shared, href: U.formsPage, what: {
          mk: 'Главната страница со формулари нуди барањата како датотеки за преземање (60 линкови кон PDF, Word и Excel датотеки) и нема формулар што се пополнува или испраќа преку интернет. За дел од постапките упатува само на електронскиот систем за одобренија за градење. Дали другите барања мора да се донесат лично не е проверено.',
          en: 'The main forms page offers requests as files to download (60 links to PDF, Word and Excel files) and has no form that can be filled in or sent online. For some procedures it points only to the electronic building-permit system. Whether the other requests must be brought in person was not checked.' } },
        { id: 63, station: 'sovet', kind: 'gap', source: now, href: U.invitation, what: {
          mk: 'Од 17-те покани за седници на Советот објавени на сајтот, од 7. до 23. седница (јануари до декември 2026), 14 се појавиле 2 до 6 дена пред седницата, 2 седум дена пред неа, а поканата за вонредната 21. седница истиот ден. Деловникот на сајтот (2006) предвидува поканата да им се испрати на советниците 7 дена порано, а во итни случаи и покусо. Сите седници се свикани за работен ден меѓу 08.30 и 16.00 часот. Пребарувањето на вестите не најде објава за јавна расправа во 2026.',
          en: 'Of the 17 invitations to Council sessions published on the site, for the 7th to the 23rd session (January to December 2026), 14 appeared 2 to 6 days before the session, 2 appeared 7 days before, and the one for the extraordinary 21st session appeared the same day. The Council’s rules on the site (2006) say the invitation is sent to councillors 7 days ahead, or less in urgent cases. All the sessions were called for a weekday between 08.30 and 16.00. A search of the news found no 2026 announcement of a public hearing.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 64
        { id: 64, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://karpos.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: до „Профил“, „Администрација“, „Урбанизам“ и „Образование“ не се стигнува со Tab (не се линкови), па нивните подменија не се отвораат; другите се отвораат со Enter. Известувањето за колачиња: до копчето „Прифати“ се стигнува по 357 притискања на Tab, не се гледа дека е избрано, а ни Enter ни празното место не го затвораат. На линкот кон службениот гласник и на копчето „Зачлени се“ на страницата за контакт не се гледа дека се избрани (ништо не е испратено). Пребарувањето успеа.",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: Tab never reaches “Профил”, “Администрација”, “Урбанизам” or “Образование” (they are not links), so their submenus cannot be opened; the others open with Enter. Cookie notice: the accept button is reached after 357 presses of Tab, shows no focus, and neither Enter nor space closes the notice. The link to the official gazette and the sign-up button on the contact page show no focus (nothing was sent). The search worked." } },
      ],
    },
    {
      // added 19 Dec 2026 by checks ACC-01, ACC-02 and ACC-05; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 65
        { id: 65, station: 'izvestaj', kind: 'gap', source: { mk: "пребарување на сајтот, по скрипта, 19.12.2026", en: "a search of the site, by a script, 19 Dec 2026" }, href: "https://karpos.gov.mk/", what: { mk: "На 19.12.2026 ги прегледавме линковите на насловната и пребаравме низ сајтот за „пристапност“, „pristapnost“ и „accessibility“, а го прегледавме и списокот на страници. Насловната има линкови кон фирма што нуди додаток за пристапност, но не најдовме изјава за пристапност на општината. Законот за пристапност бара секоја општина да објави изјава за пристапност: што на сајтот не е пристапно, зошто, каква замена има и каде да се пријави пречка.", en: "On 19 December 2026 we looked through the links on the home page and searched the site for “пристапност”, “pristapnost” and “accessibility”, and looked through its page list. The home page links to a company that offers an accessibility add-on, but we found no accessibility statement of the municipality’s own. The accessibility law requires every municipality to publish an accessibility statement: what on the site is not accessible, why, what alternative there is, and where to report a barrier." } },
      ],
    },
  ],
  walk: [],
  leftOut: [
    { mk: 'Имиња на лица од документите и страниците (службени лица, инвеститори во одобренија за градба, имиња во записниците).', en: 'Names of people from documents and pages (officials, applicants in building permits, names in the minutes).' },
  ],
  ideas: [],
}
