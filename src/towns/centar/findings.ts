/**
 * What was found on the websites of the Municipality of Centar, in Macedonian and English. The first findings were approved on 1 Dec 2026.
 * Sources: pages of centar.gov.mk and the addresses it links to, read on 1 Dec 2026; 29 documents downloaded from it that day with permission; the automatic checks of that day (kit/audits/centar*.json); the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, severity.ts and cards.json use it.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

export const U = {
  channel: 'https://www.youtube.com/@opstinacentar2154',
  budget: 'https://www.centar.gov.mk/dokumenti/budzet/budzet-opstina-centar',
  budgetTop: 'https://www.centar.gov.mk/dokumenti/budzet',
  accounts: 'https://www.centar.gov.mk/dokumenti/budzet/zavrsni-smetki',
  quarterly: 'https://www.centar.gov.mk/dokumenti/budzet/kvartalni-izvestai',
  gazettes: 'https://www.centar.gov.mk/dokumenti/dokumenti-opstina/sluzben-glasnik',
  councilDocs: 'https://www.centar.gov.mk/opstina/organi/sovet/dokumenti-sovet',
  plans: 'https://www.centar.gov.mk/dokumenti/javni-nabavki/planirani-javni-nabavki',
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  openData: 'https://www.centar.gov.mk/dokumenti/opstinski-dokumenti/otvoreni-podatoci',
  infoList: 'https://www.centar.gov.mk/informacii/sloboden-pristap-informacii/lista-na-informacii-od-javen-karakter',
  agendas: 'https://www.centar.gov.mk/opstina/sovet/sednici/dneven-red',
  sessions: 'https://www.centar.gov.mk/opstina/organi/sovet/sednici',
  live: 'https://www.centar.gov.mk/opstina/sovet/sednici/live-stream',
  notice10: 'https://www.centar.gov.mk/medija/soopshtenija-sednica/260720-deseta-sednica-dneven-red-2026-godina',
  urbanLaw: 'https://www.centar.gov.mk/proekti-ustanovi/urbanizam/regulativa',
  fees: 'https://www.centar.gov.mk/za-gragjanite/danoci-taksi/lokalni-taksi-drugi-davacki',
  home: 'https://www.centar.gov.mk/',
  sub: 'https://www.centar.gov.mk/opstina',
  enContact: 'https://www.centar.gov.mk/en/node/9',
  missing: 'https://www.centar.gov.mk/nepostoecka-stranica-404-test',
  gisHttp: 'http://gis.centar.gov.mk/',
  report: 'https://www.centar.gov.mk/informacii/servisni-informacii/dadi-predlog-prijavi-problem',
  corruption: 'https://www.centar.gov.mk/informacii/servisni-informacii/prijavi-korupcija',
  service: 'https://www.centar.gov.mk/informacii/servisni-informacii',
  contact: 'https://www.centar.gov.mk/kontakt',
  councillors: 'https://www.centar.gov.mk/opstina/organi/sovet/sovetnici',
  // second stage
  pocAccounts: 'https://poc.mk/?page_id=1294',
  pocRules: 'https://poc.mk/?page_id=181',
  annual: 'https://www.centar.gov.mk/dokumenti/budzet/godishni-izveshtai',
  chart: 'https://www.centar.gov.mk/administracija/organizacija/organizaciska-struktura',
  cleaning: 'https://www.centar.gov.mk/administracija/sektori/sektor-ureduvanje-gradezno-zemjiste-komunalni-raboti-zastita-zivotna-sredina',
  consult: 'https://www.centar.gov.mk/za-gragjanite/opstina-gragjani/konsultacii-gragjani',
  energy: 'https://www.centar.gov.mk/proekti-ustanovi/javni-pretprijatija/energija-centar',
  goce: 'https://www.gocedelcev.edu.mk/',
  integrity: 'https://www.centar.gov.mk/informacii/sloboden-pristap-informacii/politika-na-integritet',
  jadro: 'https://centarjadro.mk/',
  kgPage: 'https://www.centar.gov.mk/detski-gradinki/detska-gradinka-koco-racin',
  kiroContact: 'https://ooukirogligorov.edu.mk/contact.php',
  kiroDocs: 'https://ooukirogligorov.edu.mk/dokumenti-12.html',
  korcInfo: 'https://korcagin.mk/informacii-od-javen-karakter/',
  mayor: 'https://www.centar.gov.mk/opstina/organi/gradonacalnik',
  miladinovInfo: 'https://ooudimitarmiladinov.edu.mk/%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B8/%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D0%B8-%D0%BE%D0%B4-%D1%98%D0%B0%D0%B2%D0%B5%D0%BD-%D0%BA%D0%B0%D1%80%D0%B0%D0%BA%D1%82%D0%B5%D1%80/',
  newsSecond: 'https://www.centar.gov.mk/informacii/odnosi-so-javnost/novosti',
  oktFiles: 'https://oou11oktomvricentar.edu.mk/%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B8/%D1%84%D0%B8%D0%BD%D0%B0%D0%BD%D1%81%D0%B8%D0%B8/%D0%B7%D0%B0%D0%B2%D1%80%D1%88%D0%BD%D0%B8-%D1%81%D0%BC%D0%B5%D1%82%D0%BA%D0%B8/',
  pestaloci: 'http://ooupestaloci.edu.mk/',
  pocContact: 'https://poc.mk/?page_id=18',
  pocEmpty: 'https://poc.mk/?page_id=177',
  pocHome: 'https://poc.mk/',
  pocProc: 'https://poc.mk/?page_id=187',
  schoolList: 'https://www.centar.gov.mk/obrazovanie/osnovni-ucilista',
  service9: 'https://www.centar.gov.mk/za-gragjanite/registar-uslugi/administrativni-taksi-spisi-dejstvia-organi-opstina',
  taxes: 'https://www.centar.gov.mk/za-gragjanite/danoci-taksi/lokalni-danoci',
}

const video = { mk: 'каналот на општината на YouTube и страниците на сајтот, проверени 1.12.2026', en: 'the municipality’s YouTube channel and the site’s pages, checked 1 Dec 2026' }
const pdf = { mk: 'документите преземени од сајтот и читани, 1.12.2026', en: 'documents downloaded from the site and read, 1 Dec 2026' }
const page = { mk: 'проверено во прелистувач, 1.12.2026', en: 'checked in a browser, 1 Dec 2026' }
const link = { mk: 'проверка на линковите по заглавија и во прелистувач, 1.12.2026', en: 'link check by headers and in a browser, 1 Dec 2026' }
const auto = { mk: 'автоматска проверка во прелистувач (axe-core 4.14.1), 1.12.2026', en: 'automatic check in a browser (axe-core 4.14.1), 1 Dec 2026' }
const head = { mk: 'проверка на адресите и заглавијата, 1.12.2026', en: 'check of addresses and headers, 1 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 1.12.2026', en: 'e-nabavki.gov.mk, 1 Dec 2026' }

// second stage
const s2Auto = { mk: 'автоматска проверка во прелистувач (axe-core), 1.12.2026', en: 'automatic check in a browser (axe-core), 1 Dec 2026' }
const s2Head = { mk: 'проверка на адресите, сертификатите и заглавијата, 1.12.2026', en: 'check of addresses, certificates and headers, 1 Dec 2026' }
const s2Link = { mk: 'проверка на линковите по заглавија и во прелистувач, 1.12.2026', en: 'link check by headers and in a browser, 1 Dec 2026' }
const s2Orgs = { mk: 'сајтовите на училиштата, градинките и претпријатијата, проверени 1.12.2026', en: 'the websites of the schools, kindergartens and companies, checked 1 Dec 2026' }
/** The eighth school's site was switched off on 1 Dec and read on 22 Dec 2026: findings that count it carry both dates. */
const withKim = (s: { mk: string; en: string }) => ({ mk: `${s.mk}; ООУ „Св. Кирил и Методиј“ на 22.12.2026`, en: `${s.en}; Sv. Kiril i Metodij school on 22 Dec 2026` })
const s2Page = { mk: 'проверено во прелистувач, 1.12.2026', en: 'checked in a browser, 1 Dec 2026' }
const s2Video = { mk: 'каналот на општината на YouTube, 1.12.2026', en: 'the municipality’s YouTube channel, 1 Dec 2026' }
const s2Files = { mk: 'преземени датотеки, прочитани 1.12.2026', en: 'downloaded files, read 1 Dec 2026' }

export const FINDINGS: Findings = {
  areas: AREAS,
  // how far the yardstick (docs/BENCHMARK.md) has been run in this first pass; schools and public companies have not been read
  coverage: { A: 'partial', B: 'partial', C: 'partial', D: 'partial', E: 'partial', F: 'partial', G: 'partial', H: 'partial', I: 'tested', J: 'partial', K: 'partial', L: 'partial', M: 'partial', N: 'partial' },
  scope: { mk: 'Сајтот на Општина Центар, картографскиот портал и 3Д-моделот, адресите до кои тие водат, 29 преземени документи на општината и националниот портал за набавки, 1.12.2026. Училиштата, градинките и општинските претпријатија уште не се прегледани. Секој наод има извор. Имиња на приватни лица не објавуваме.', en: 'The website of the Municipality of Centar, its map portal and 3D model, the addresses they lead to, 29 documents downloaded from the municipality and the national procurement portal, 1 Dec 2026. Its schools, kindergartens and companies have not been read yet. Every finding has a source. We don’t publish private individuals’ names.' },
  key: [],
  keyPhysical: [],
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 1
        { id: 1, station: 'budzet', kind: 'gap', source: pdf, href: U.budget, what: {
          mk: 'Буџетот за 2026 (78 страници), предлогот за него (86), измената за 2026 (52) и буџетите за 2025 и 2024 (по 52 страници) се скенирани: ниту на една од 320-те страници нема текст. Пребарување за „буџет“ или „приходи“ не наоѓа ништо. Табелите во буџетот за 2026 се поставени странично. Измената донесена на 13 ноември ја нема на страницата „Буџет“; во службениот гласник и таа е скенирана.',
          en: 'The 2026 budget (78 pages), its draft (86), the 2026 revision (52) and the 2025 and 2024 budgets (52 pages each) are scans: not one of the 320 pages has any text. A search for the Macedonian words for budget or revenue finds nothing. The tables of the 2026 budget lie sideways. The revision adopted on 13 November is not on the Budget page; its copy in the official gazette is a scan too.' } },
        // 2
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.accounts, what: {
          mk: 'Завршната сметка за 2025 (58 страници, 7,7 MB) е скенирана: на ниту една страница нема текст. Скениран е и примерокот во службениот гласник. Годишниот извештај за 2025 (62 страници) може да се пребара на 60 од нив.',
          en: 'The 2025 final account (58 pages, 7.7 MB) is a scan: no page has any text. Its copy in the official gazette is a scan too. The 2025 annual report (62 pages) can be searched on 60 of them.' } },
        // 3
        { id: 3, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Во шесте квартални извештаи од јануари 2025 до јуни 2026 текстот може да се пребара, но службените табели на почетокот и одлуките на крајот се скенирани: 39 од 278 страници (14 %).',
          en: 'In the six quarterly reports from January 2025 to June 2026 the narrative can be searched, but the official tables at the front and the decisions at the back are scans: 39 of 278 pages (14%).' } },
        // 4
        { id: 4, station: 'sovet', kind: 'gap', source: { mk: 'документите преземени од сајтот и читани, 28.12.2026', en: 'documents downloaded from the site and read, 28 Dec 2026' }, href: U.gazettes, what: {
          mk: 'Од 13-те службени гласници за 2026 (892 страници), 180 страници (20 %) се скенирани на кои може да се пребара само заглавието со датумот, бројот на гласникот и страницата. Меѓу нив се завршната сметка за 2025 и двете измени на буџетот за 2026. Шест броја не може да се пребараат: на секој над 5 % од страниците се скенирани на тој начин.',
          en: 'Of the 13 official gazettes of 2026 (892 pages), 180 pages (20%) are scans on which only the header with the date, issue and page number can be searched. Among them are the 2025 final account and both revisions of the 2026 budget. Six issues cannot be searched: in each, over 5% of the pages are such scans.' } },
        // 5
        { id: 5, station: 'sovet', kind: 'record', source: pdf, href: U.councilDocs, what: {
          mk: 'Статутот (пречистен текст од јули 2021, 38 страници) и Деловникот на Советот (50 страници) се објавени и може да се пребараат; една страница од Статутот нема текст.',
          en: 'The Statute (consolidated text of July 2021, 38 pages) and the Council’s Rules of Procedure (50 pages) are published and can be searched; one page of the Statute has no text.' } },
        // 6
        { id: 6, station: 'budzet', kind: 'gap', source: page, href: U.quarterly, what: {
          mk: 'Страницата „Квартални извештаи“ на 1 декември ги нуди извештаите до јуни 2026. Извештајот за периодот до 30 септември 2026 не е на неа.',
          en: 'On 1 December the “Quarterly reports” page offers reports up to June 2026. The report for the period to 30 September 2026 is not on it.' } },
        // 7
        { id: 7, station: 'budzet', kind: 'gap', source: page, href: U.budgetTop, what: {
          mk: 'На страниците за буџетот не најдовме месечен извештај за извршувањето на буџетот за ниту еден месец од 2026.',
          en: 'On the budget pages no monthly report on carrying out the budget was found for any month of 2026.' } },
        // 8
        { id: 8, station: 'budzet', kind: 'gap', source: page, href: U.budget, what: {
          mk: 'На 1 декември 2026 на сајтот нема предлог-буџет за 2027. Најновиот предлог таму, за 2026, носи на корицата „декември 2025“.',
          en: 'On 1 December 2026 the site offers no draft budget for 2027. The newest draft there, for 2026, is dated December 2025 on its cover.' } },
        // 9
        { id: 9, station: 'budzet', kind: 'gap', source: page, href: U.budgetTop, what: {
          mk: 'Страницата „Буџет“ нуди „Граѓански буџет“ за 2025. За 2026 таков документ не најдовме на сајтот. Линкот „Мој буџет“ води до посебен сајт што одби автоматско читање.',
          en: 'The Budget page offers a “citizens’ budget” for 2025. No such document for 2026 was found on the site. The “My budget” link leads to a separate site that refused automated reading.' } },
        // 10
        { id: 10, station: 'budzet', kind: 'gap', source: page, href: U.plans, what: {
          mk: 'Страниците „Јавни набавки“ ги прикажуваат списоците од националниот портал (планови за 2026, огласи, склучени и реализирани договори). Сопствени датотеки со планови најдовме за 2023 и 2024, на листата на информации.',
          en: 'The “Public procurement” pages show the national portal’s lists (2026 plans, calls, concluded and completed contracts). Plan files of the municipality’s own were found for 2023 and 2024, on the list of information.' } },
        // 11
        { id: 11, station: 'budzet', kind: 'record', source: { mk: 'e-nabavki.gov.mk, 17.12.2026', en: 'e-nabavki.gov.mk, 17 Dec 2026' }, href: U.portal, what: {
          mk: 'Порталот за јавни набавки покажува 280 договори на општината од 22.2.2023 до 16.12.2026, вкупно околу 1.451 милион денари како што ги покажува порталот. Десетте најголеми се околу 44 % од износот. Меѓу нив има еден за сајт (245.000 денари, јули 2024).',
          en: 'The procurement portal shows 280 contracts of the municipality from 22 Feb 2023 to 16 Dec 2026, about 1,451 million denars in total as the portal shows them. The ten biggest are about 44% of the amount. One of them is for a website (245,000 denars, July 2024).' } },
        // 12
        { id: 12, station: 'prashaj', kind: 'gap', source: page, href: U.openData, what: {
          mk: 'Страницата „Отворени податоци“ набројува 21 вид податоци. 13 од нив имаат празен линк, што ја отвора истата страница; 7 водат до обични страници на сајтот, а само еден до датотека: табела со вработените, во Excel, со „04.2025“ во името.',
          en: 'The “Open data” page lists 21 kinds of data. 13 of them have an empty link that opens the same page; 7 lead to ordinary pages of the site, and only one to a file: a table of staff, in Excel, with “04.2025” in its name.' } },
        // 13
        { id: 13, station: 'prashaj', kind: 'gap', source: page, href: U.infoList, what: {
          mk: 'Најновиот годишен извештај за барањата за информации што го нуди сајтот е за 2023 (на листата на информации); страницата „Информации од јавен карактер“ нуди извештај за 2021.',
          en: 'The newest annual report on requests for information that the site offers is for 2023 (on the list of information); the “Public information” page offers the report for 2021.' } },
      ],
    },
    {
      id: 'decisions', title: { mk: 'Одлуки и Совет', en: 'Decisions and the Council' }, items: [
        // 14
        { id: 14, station: 'sovet', kind: 'gap', source: page, href: U.agendas, what: {
          mk: 'Од 14 покани за редовни седници на Советот, од декември 2025 до ноември 2026, 9 се објавени 2 до 6 дена пред седницата, а 5 седум дена пред неа. Деловникот на сајтот вели поканата да им се испрати на советниците најдоцна 7 дена пред седницата.',
          en: 'Of the 14 invitations to regular Council sessions from December 2025 to November 2026, 9 appeared 2 to 6 days before the session and 5 appeared 7 days before. The Council’s rules on the site say the invitation is to be sent to councillors at least 7 days ahead.' } },
        // 15
        { id: 15, station: 'sovet', kind: 'gap', source: page, href: U.sessions, what: {
          mk: 'На страниците за седниците има покани со дневен ред, но не и записник. Вестите известуваат за поединечни одлуки или расправи од дел од седниците; за 8 од 15 седници постари од 30 дена не најдовме ни таква вест. Донесените акти се во службените гласници, во кои дел од страниците се скенирани. Страницата „Совет“ најавува дека во тој дел има записници од седниците.',
          en: 'The session pages hold invitations with agendas, but no minutes. News posts report single decisions or debates of some sessions; for 8 of the 15 sessions older than 30 days no such post was found either. The adopted acts are in the official gazettes, where some pages are scans. The Council page says this section holds the minutes of sessions.' } },
        // 16
        { id: 16, station: 'sovet', kind: 'record', source: video, href: U.channel, what: {
          mk: 'Секоја седница на Советот од декември 2025 до ноември 2026 (15, со вонредната) има јавна снимка на каналот на општината на YouTube. Страницата „Live Stream“ на сајтот не води до каналот.',
          en: 'Every Council session from December 2025 to November 2026 (15, counting the extraordinary one) has a public recording on the municipality’s YouTube channel. The site’s “Live Stream” page does not link to the channel.' } },
        // 17
        { id: 17, station: 'sovet', kind: 'mistake', source: page, href: U.notice10, what: {
          mk: 'Објавата од 21 јули 2026 е насловена „Десета седница“, а текстот во неа ја свикува деветтата седница, за 23 јули. Деветта седница е веќе објавена за 30 јуни.',
          en: 'The post of 21 July 2026 is headed “Tenth session”, while its text convenes the ninth session, for 23 July. A ninth session had already been announced for 30 June.' } },
      ],
    },
    {
      id: 'websites', title: { mk: 'Сајтови, пристапност и безбедност', en: 'Websites, access and security' }, items: [
        // 18
        { id: 18, station: 'izvestaj', kind: 'mistake', source: link, href: U.infoList, what: {
          mk: 'Од 1.118 линкови кон датотеки и страници на сајтот на општината, 7 враќаат „не е пронајдено“: четирите стратегии (образование, култура, социјална заштита и млади) и линкот „Контакт“ на листата на информации, „Листа на времено ангажирани лица“ на страницата „Организација“ и еден урбанистички проект.',
          en: 'Of 1,118 links to files and pages on the municipality’s site, 7 answer “not found”: the four strategies (education, culture, social care and youth) and the “Contact” link on the list of information, the “List of temporarily engaged persons” on the Organisation page, and one urban project.' } },
        // 19
        { id: 19, station: 'izvestaj', kind: 'mistake', source: link, href: U.infoList, what: {
          mk: 'Десет надворешни линкови не отвораат страница: седум на листата на информации (закони на министерства и една страница на општинското претпријатие за паркирање), две кон закони на страницата за урбанистичка регулатива и една на страницата на градоначалникот. На 28.12.2026 осум одговараат „не е пронајдено“, адресата ams.gov.mk не постои, а mioa.gov.mk не одговори.',
          en: 'Ten outside links open no page: seven on the list of information (ministries’ pages on laws, and a page of the municipality’s own parking company), two to laws on the urban planning rules page, and one on the mayor’s page. On 28 December 2026 eight answer “not found”, the address ams.gov.mk does not exist, and mioa.gov.mk did not answer.' } },
        // 20
        { id: 20, station: 'izvestaj', kind: 'mistake', source: page, href: U.fees, what: {
          mk: 'Страниците „Локални такси и други давачки“, „Граѓански организации“, „Пријави корупција“ и „Live Stream“ имаат само наслов. Во „Политика на приватност“ на местото на име стои „XXX“.',
          en: 'The pages “Local fees and other charges”, “Civil society organisations”, “Report corruption” and “Live Stream” have only a heading. In the privacy policy, “XXX” stands where a name should be.' } },
        // 21
        { id: 21, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'Автоматската проверка најде сериозни пропусти на сите 11 тестирани страници на сајтот, картографскиот портал и 3Д-моделот: меѓу нив копче без име, слаб контраст на текст (25 места на насловната), премали копчиња и полиња за избор без име.',
          en: 'The automatic check found serious failures on all 11 tested pages of the website, the map portal and the 3D model, among them a button with no name, weak text contrast (25 places on the home page), targets that are too small and drop-down lists with no name.' } },
        // 22
        { id: 22, station: 'izvestaj', kind: 'gap', source: auto, href: U.sub, what: {
          mk: 'На екран широк 375 пиксели насловната и „Контакт“ се собираат, но тестираните внатрешни страници се широки околу 590 до 640 пиксели: текстот се собира, а страницата може да се повлече настрана, во празен простор.',
          en: 'On a screen 375 pixels wide the home and Contact pages fit, but the inner pages tested are about 590 to 640 pixels wide: the text fits, and the page can be dragged sideways into empty space.' } },
        // 23
        { id: 23, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'При отворање без зачувана копија, насловната на сајтот пренесе меѓу 4,7 и 5,3 MB во околу 170 барања.',
          en: 'Loaded without a saved copy, the website’s home page transferred between 4.7 and 5.3 MB in about 170 requests.' } },
        // 24
        { id: 24, station: 'izvestaj', kind: 'gap', source: page, href: U.enContact, what: {
          mk: 'Во англиската верзија дел од менито е преведен, но страниците „Контакт“ и „Услуги“ и насловната се на македонски.',
          en: 'In the English version part of the menu is translated, but the Contact and Services pages and the home page are in Macedonian.' } },
        // 25
        { id: 25, station: 'izvestaj', kind: 'mistake', source: page, href: U.missing, what: {
          mk: 'Кога адресата не постои, македонскиот сајт пишува „Page not found“ и „The requested page could not be found“.',
          en: 'When an address does not exist, the Macedonian site says “Page not found” and “The requested page could not be found”.' } },
        // 26
        { id: 26, station: 'izvestaj', kind: 'gap', source: head, href: U.gisHttp, what: {
          mk: 'Адресата http://gis.centar.gov.mk/ одговара „403 Forbidden“ наместо да пренасочи кон безбедната. Преку https порталот се отвора, а главниот сајт пренасочува.',
          en: 'The address http://gis.centar.gov.mk/ answers “403 Forbidden” instead of redirecting to the secure one. Over https the portal opens, and the main website does redirect.' } },
        // 27
        { id: 27, station: 'izvestaj', kind: 'gap', source: head, href: U.home, what: {
          mk: 'Насловните на сајтот и на картографскиот портал не испраќаат Strict-Transport-Security ниту Content-Security-Policy.',
          en: 'The home pages of the website and of the map portal send neither Strict-Transport-Security nor Content-Security-Policy.' } },
        // 28
        { id: 28, station: 'izvestaj', kind: 'gap', source: head, href: U.home, what: {
          mk: 'Сајтот во секој одговор најавува „Drupal 9“. Поддршката за таа верзија заврши на 1 ноември 2023 (drupal.org/psa-2023-11-01).',
          en: 'In every response the website announces “Drupal 9”. Support for that version ended on 1 November 2023 (drupal.org/psa-2023-11-01).' } },
        // 29
        { id: 29, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'При прво отворање сајтот и картографскиот портал вчитуваат фонтови од Google, пред читателот да се согласи. Колачиња пред согласност на сајтот не се забележани.',
          en: 'On a first visit the website and the map portal load fonts from Google before the reader agrees. No cookies were seen on the website before consent.' } },
        // 30
        { id: 30, station: 'popravi', kind: 'gap', source: page, href: U.report, what: {
          mk: 'Формуларот за предлози и проблеми бара име и е-пошта, а нуди полиња за телефон, адреса на живеење и прилози. Покрај него нема текст за тоа што се прави со податоците. Политиката на приватност е достапна од менито, а на „Контакт“ има линк кон офицерот за заштита на податоците; политиката не кажува конкретни рокови на чување.',
          en: 'The form for suggestions and problems requires a name and e-mail and offers fields for telephone, home address and attachments. No text beside it says what happens with the data. The privacy policy can be reached from the menu, and the Contact page links to the data protection officer; the policy gives no concrete retention periods.' } },
        // 31
        { id: 31, station: 'izvestaj', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'Меѓу договорите има набавка на сајт за општината (245.000 денари, 11.7.2024, АЛФАКОМ СОЛУЦИИ) и три за ГИС-порталот од 2023 до 2026 (вкупно околу 19,0 милиони денари).',
          en: 'The contracts include a website for the municipality (245,000 denars, 11 Jul 2024, АЛФАКОМ СОЛУЦИИ) and three for the GIS portal from 2023 to 2026 (about 19.0 million denars in all).' } },
      ],
    },
    {
      id: 'rights', title: { mk: 'Права, безбедност и контакт', en: 'Rights, safety and contact' }, items: [
        // 32
        { id: 32, station: 'prashaj', kind: 'gap', source: page, href: U.corruption, what: {
          mk: 'Страницата „Пријавете корупција“ има само наслов: нема лице, телефон, формулар ниту тело надвор од општината.',
          en: 'The “Report corruption” page has only its heading: no person, telephone or form, and no body outside the municipality.' } },
        // 33
        { id: 33, station: 'izvestaj', kind: 'gap', source: page, href: U.home, what: {
          mk: 'На насловната на centar.gov.mk не најдовме број 112, ни во текстот ни на сликите. Истиот ден на неа имаше известување за вода за пиење од јавни чешми.',
          en: 'The home page of centar.gov.mk shows no number 112, in its text or its pictures. On the same day it carried a notice about drinking water from public fountains.' } },
        // 34
        { id: 34, station: 'popravi', kind: 'gap', source: page, href: U.report, what: {
          mk: 'Предлог или проблем се испраќа преку формулар без најава и без код за проверка; се бараат име, е-пошта, прием, тема и порака. Пријавите и нивниот исход не се прикажуваат.',
          en: 'A suggestion or problem is sent through a form with no sign-in and no check code; name, e-mail, recipient, topic and message are required. Reports and what became of them are not shown.' } },
        // 35
        { id: 35, station: 'prashaj', kind: 'gap', source: { mk: 'проверено во прелистувач, 28.12.2026', en: 'checked in a browser, 28 Dec 2026' }, href: U.report, what: {
          mk: 'Преку формуларот може да се прати предлог или да се пријави проблем до градоначалникот, секретарот и до секторите, но објавени прашања од граѓани со одговори не најдовме, освен едно барање за информации со одговор од 2023 година.',
          en: 'The form lets a reader send a suggestion or report a problem to the mayor, the secretary and the departments, but we found no published questions from residents with answers, apart from one request for information and its answer from 2023.' } },
        // 36
        { id: 36, station: 'prashaj', kind: 'gap', source: page, href: U.service, what: {
          mk: 'Страниците за предлози, жалби и поплаки објаснуваат како се праќаат, но не кажуваат до кога се одговара. Рокот стои во Статутот објавен на сајтот: градоначалникот одговара на претставка или предлог најдоцна за 60 дена (чл. 79).',
          en: 'The pages for suggestions and complaints explain how to send them, but not by when an answer is due. The time limit is in the Statute published on the site: the mayor answers a petition or proposal within 60 days at the latest (Art. 79).' } },
        // 37
        { id: 37, station: 'izvestaj', kind: 'gap', source: page, href: U.contact, what: {
          mk: 'На сајтот не најдовме изјава за пристапност ниту посебен начин да се пријави пречка во користењето.',
          en: 'No accessibility statement was found on the site, nor a stated way to report a barrier in using it.' } },
        // 38
        { id: 38, station: 'sovet', kind: 'record', source: page, href: U.councillors, what: {
          mk: 'Страницата „Советници“ дава службена адреса @centar.gov.mk за секој од 22-цата наведени советници; и претседателот на Советот има таква адреса.',
          en: 'The Councillors page gives an official @centar.gov.mk address for each of the 22 councillors listed; the Council’s president has one too.' } },
      ],
    },
    {
      id: 'more', title: { mk: 'Општината: втор дел', en: 'The municipality: second stage' }, items: [
        // 39
        { id: 39, station: 'sovet', kind: 'gap', source: s2Page, href: U.newsSecond, what: {
          mk: 'За измената на буџетот за 2026 што Советот ја донесе на 13 ноември (расходите паѓаат од 1.883,7 на 1.631,9 милиони денари) меѓу вестите и соопштенијата не најдовме објава со таа тема во насловот. Измената од 30 јуни се спомнува во објава насловена како одговор на тврдења на советничка група.',
          en: 'For the revision of the 2026 budget that the Council adopted on 13 November (spending falls from 1,883.7 to 1,631.9 million denars), no news post or notice with that subject in its headline was found. The 30 June revision is mentioned in a post headlined as an answer to a council group’s claims.' } },
        // 40
        { id: 40, station: 'sovet', kind: 'gap', source: s2Page, href: U.consult, what: {
          mk: 'За дел од нацртите се бараат предлози: јавна анкета за урбанистичкиот план „Барутана“ (13 август до 14 септември), два огласа за јавно излагање (27 ноември) и буџетски форуми. Извештај кои предлози се прифатени или одбиени и зошто не најдовме. Страницата „Консултации со граѓани“ има само вовед.',
          en: 'Proposals are invited on some drafts: a public survey on the Barutana urban plan (13 August to 14 September), two notices of public presentations (27 November) and budget forums. No report of which proposals were accepted or refused, and why, was found. The “Consultations with residents” page has only an introduction.' } },
        // 41
        { id: 41, station: 'popravi', kind: 'gap', source: s2Page, href: U.service9, what: {
          mk: 'Во „Регистар на услуги“ има 9 услуги со исти полиња. Кај 5 полето за рок на жалба е празно, кај 4 полето за потребни документи, а кај 4 рокот за услугата. Сите пет податоци ги имаат 3 услуги.',
          en: 'The “Register of services” has 9 services with the same fields. In 5 the appeal time is empty, in 4 the documents needed, and in 4 the time limit for the service. All five items are given for 3 services.' } },
        // 42
        { id: 42, station: 'budzet', kind: 'gap', source: s2Page, href: U.taxes, what: {
          mk: 'Страницата „Локални даноци“ има само вовед, а „Локални такси и други давачки“ само наслов. Износи за дел од таксите стојат во „Регистар на услуги“, некои според одлуки од пред повеќе години.',
          en: 'The “Local taxes” page has only an introduction and “Local fees and other charges” only a heading. Amounts for some fees are in the “Register of services”, some under decisions made years ago.' } },
        // 43
        { id: 43, station: 'budzet', kind: 'gap', source: s2Page, href: U.mayor, what: {
          mk: 'Нето платата на градоначалникот е објавена на неговата страница (100.237 денари). За надоместоците на советниците најдовме само вкупен износ во Годишниот извештај за 2025 (7.543.100 денари), не и износ по советник.',
          en: 'The mayor’s net pay is published on the mayor’s page (100,237 denars). For councillors’ fees only a total was found, in the 2025 annual report (7,543,100 denars), not an amount per councillor.' } },
        // 44
        { id: 44, station: 'sovet', kind: 'gap', source: s2Page, href: U.annual, what: {
          mk: 'Годишниот извештај на општината за 2025 и годишниот извештај на претпријатието за паркирање за 2025 се објавени. За културно-социјалниот простор „Јадро“ извештај за работата за 2025 не најдовме, а за „Енергија Центар“ гласникот објавува само заклучок дека финансискиот извештај е усвоен.',
          en: 'The municipality’s annual report for 2025 and the parking company’s annual report for 2025 are published. No 2025 report on the work of the Jadro cultural space was found, and for Energija Centar the gazette prints only a conclusion that its financial report was adopted.' } },
        // 45
        { id: 45, station: 'prashaj', kind: 'gap', source: s2Page, href: U.integrity, what: {
          mk: 'Страницата „Политика на интегритет“ нуди само антикорупциски правилник за подароци и судир на интереси од 2024. План за интегритет и етички кодекс на општината не најдовме.',
          en: 'The “Integrity policy” page offers only an anti-corruption rulebook on gifts and conflicts of interest from 2024. No integrity plan and no code of ethics of the municipality was found.' } },
        // 46
        { id: 46, station: 'prashaj', kind: 'gap', source: s2Page, href: U.chart, what: {
          mk: 'Органограмот на општинската администрација е објавен како слика на која не пишува датум.',
          en: 'The chart of the municipal administration is published as a picture that carries no date.' } },
        // 47
        { id: 47, station: 'prashaj', kind: 'gap', source: { mk: 'проверено во прелистувач, 28.12.2026', en: 'checked in a browser, 28 Dec 2026' }, href: U.infoList, what: {
          mk: 'На списокот на информации од јавен карактер најдовме само еден објавен одговор на барање за информации: од 16 март 2023 година, како скениран документ што не може да се пребара. Понови одговори на прегледаните страници не најдовме.',
          en: 'On the list of public information we found only one published answer to a request for information: dated 16 March 2023, as a scan that cannot be searched. We found no newer answers on the pages read.' } },
        // 48
        { id: 48, station: 'izvestaj', kind: 'gap', source: s2Video, href: U.newsSecond, what: {
          mk: 'Десетте најнови видеа на каналот на општината, меѓу нив снимките од седниците, имаат само автоматски титлови. Ниту едно нема титлови што ги направил или проверил човек.',
          en: 'The ten newest videos on the municipality’s channel, session recordings among them, have only automatic captions. None has captions made or checked by a person.' } },
        // 49
        { id: 49, station: 'prashaj', kind: 'gap', source: s2Orgs, href: U.pocContact, what: {
          mk: 'Лице за контакт за луѓе со попреченост најдовме само кај претпријатието за паркирање. Не најдовме такво кај општината, кај училиштата, градинките и кај „Јадро“.',
          en: 'A contact person for people with disabilities was found only at the parking company. None was found at the municipality, the schools, the kindergartens or Jadro.' } },
        // 50
        { id: 50, station: 'izvestaj', kind: 'gap', source: s2Page, href: U.cleaning, what: {
          mk: 'На сајтот на општината не најдовме кога се собира отпадот ниту правила за одвојување. Вестите известуваат за поставени контејнери за текстил.',
          en: 'The municipality’s site gives no waste collection times and no sorting rules that could be found. News posts report containers for textiles being placed.' } },
        // 51
        { id: 51, station: 'izvestaj', kind: 'mistake', source: s2Page, href: U.kgPage, what: {
          mk: 'На сајтот на општината, страницата за градинката „Кочо Рацин“ во описот пишува за градинката „13 Ноември“ (капацитет 610, запишани 881), а на страницата за „Раде Јовчевски – Корчагин“ горе стои бројката на „Кочо Рацин“ (680 места).',
          en: 'On the municipality’s site, the description on the Kočo Racin kindergarten’s page is about the 13 Noemvri kindergarten (610 places, 881 children), and the top of the Rade Jovčevski – Korčagin page shows Kočo Racin’s figure (680 places).' } },
      ],
    },
    {
      id: 'orgs', title: { mk: 'Училишта, градинки и друштва', en: 'Schools, kindergartens and companies' }, items: [
        // 52
        { id: 52, station: 'izvestaj', kind: 'mistake', source: s2Link, href: U.jadro, what: {
          mk: 'На насловната на „Јадро“ копчето „Резервирај простор“ и линкот „Програми“ водат до „404“. На насловната на ООУ „Гоце Делчев“ три документи водат до „404“.',
          en: 'On Jadro’s home page the “Reserve a space” button and the “Programmes” link lead to “404”. On the home page of the Goce Delčev school three documents lead to “404”.' } },
        // 53
        { id: 53, station: 'izvestaj', kind: 'mistake', source: s2Link, href: U.oktFiles, what: {
          mk: 'Кај ООУ „11 Октомври“ 20 линкови кон завршни сметки (2021 до 2023) и кон информации од јавен карактер водат на адреса „11oktomvri.localhost“, што постои само на компјутерот на кој сајтот бил правен. Од 2.184 други линкови на 12 сајтови проверени по заглавија, 14 враќаат „не е пронајдено“.',
          en: 'At the 11 Oktomvri school, 20 links to final accounts (2021 to 2023) and to public information lead to the address “11oktomvri.localhost”, which exists only on the computer the site was built on. Of 2,184 other links on 12 sites checked by headers, 14 answer “not found”.' } },
        // 54
        { id: 54, station: 'izvestaj', kind: 'gap', source: s2Orgs, href: U.energy, what: {
          mk: '„Енергија Центар“, друштвото на општината за струја, нема свој сајт: има само една страница на сајтот на општината, без контакт на друштвото.',
          en: 'Energija Centar, the municipality’s electricity company, has no website of its own: it has one page on the municipality’s site, with no contact of the company.' } },
        // 55
        { id: 55, station: 'izvestaj', kind: 'mistake', source: s2Orgs, href: U.pocEmpty, what: {
          mk: 'На сајтот на претпријатието за паркирање 11 страници имаат само наслов, меѓу нив „Организациона структура“ и „Информации од јавен карактер“. Кај градинките „13 Ноември“ и „Корчагин“ дел од ставките во списокот на задолжителни информации се напишани како линкови, а не водат никаде. Адресите на две страници на ООУ „Гоце Делчев“ се останати од шаблон.',
          en: 'On the parking company’s site 11 pages have only a heading, among them “Organisation structure” and “Public information”. At the 13 Noemvri and Korčagin kindergartens some items in the list of required information are written as links but lead nowhere. Two pages of the Goce Delčev school keep addresses left from a template.' } },
        // 56
        { id: 56, station: 'izvestaj', kind: 'gap', source: withKim(s2Auto), href: U.goce, what: {
          mk: 'Насловните на 7 од 13 сајтови пренесуваат над 3 MB: од 6,4 до 15,7 MB.',
          en: 'The home pages of 7 of 13 sites transfer over 3 MB: from 6.4 to 15.7 MB.' } },
        // 57
        { id: 57, station: 'izvestaj', kind: 'mistake', source: s2Head, href: U.schoolList, what: {
          mk: 'Безбедносниот сертификат на ООУ „Коле Неделковски“ истекол на 25 јуни 2026, па линкот што го дава општината прикажува предупредување. Тој сајт и сајтот на ООУ „Песталоци“ не пренасочуваат од несигурната кон сигурната адреса.',
          en: 'The security certificate of the Kole Nedelkovski school expired on 25 June 2026, so the link the municipality gives shows a warning. That site and the Pestalozzi school’s site do not redirect from the insecure address to the secure one.' } },
        // 58
        { id: 58, station: 'izvestaj', kind: 'gap', source: withKim(s2Head), href: U.pocHome, what: {
          mk: 'Од 13 сајтови, 11 не ги испраќаат Strict-Transport-Security или Content-Security-Policy.',
          en: 'Of 13 sites, 11 do not send Strict-Transport-Security or Content-Security-Policy.' } },
        // 59
        { id: 59, station: 'izvestaj', kind: 'gap', source: s2Head, href: U.jadro, what: {
          mk: 'Против фалсификувана е-пошта: на доменот на ООУ „Димитар Миладинов“, на градинката „Кочо Рацин“ и на „Јадро“ нема ни SPF ни DMARC, а на ООУ „11 Октомври“ нема DMARC. Кај уште два домена DMARC само следи.',
          en: 'Against forged e-mail: the domains of the Dimitar Miladinov school, the Kočo Racin kindergarten and Jadro have neither SPF nor DMARC, and the 11 Oktomvri school’s has no DMARC. On two more domains DMARC only monitors.' } },
        // 60
        { id: 60, station: 'izvestaj', kind: 'gap', source: s2Head, href: U.goce, what: {
          mk: 'Сајтот на ООУ „Гоце Делчев“ најавува PHP 5.6.40, чија поддршка заврши на крајот на 2018. Сајтот на претпријатието за паркирање најавува PHP 7.2 и 8.0, чија поддршка исто така заврши.',
          en: 'The Goce Delčev school’s site announces PHP 5.6.40, whose support ended at the close of 2018. The parking company’s site announces PHP 7.2 and 8.0, whose support has also ended.' } },
        // 61
        { id: 61, station: 'izvestaj', kind: 'gap', source: withKim(s2Auto), href: U.pestaloci, what: {
          mk: 'Насловните на ООУ „Гоце Делчев“ и ООУ „Песталоци“ повикуваат Facebook пред читателот да се согласи. Седум сајтови пред согласност вчитуваат фонтови од надворешни мрежи.',
          en: 'The home pages of the Goce Delčev and Pestalozzi schools contact Facebook before the reader agrees. Seven sites load fonts from outside networks before consent.' } },
        // 62
        { id: 62, station: 'popravi', kind: 'gap', source: s2Orgs, href: U.kiroContact, what: {
          mk: 'Контакт-формуларите на училиштата „Киро Глигоров“, „Песталоци“ и „Коле Неделковски“ и на „Јадро“ бараат име и е-пошта, а ни покрај нив ни на сајтот не најдовме известување за приватност.',
          en: 'The contact forms of the Kiro Gligorov, Pestalozzi and Kole Nedelkovski schools and of Jadro ask for a name and e-mail, and no privacy notice was found beside them or on those sites.' } },
        // 63
        { id: 63, station: 'izvestaj', kind: 'gap', source: withKim(s2Auto), href: U.goce, what: {
          mk: 'Автоматската проверка најде сериозен пропуст на 58 од 61 тестирана страница на 13-те сајтови на училиштата, градинките и претпријатијата: најчесто слаб контраст на текст и линк без име.',
          en: 'The automatic check found a serious failure on 58 of 61 tested pages across the 13 school, kindergarten and company sites: most often weak text contrast and a link with no name.' } },
        // 64
        { id: 64, station: 'izvestaj', kind: 'mistake', source: withKim(s2Auto), href: U.kiroContact, what: {
          mk: 'Насловните на 9 од 13 сајтови немаат ознака за јазик (3) или кажуваат дека се на англиски (6), иако се на македонски.',
          en: 'The home pages of 9 of 13 sites have no language mark (3) or say they are in English (6), though they are in Macedonian.' } },
        // 65
        { id: 65, station: 'izvestaj', kind: 'gap', source: withKim(s2Orgs), href: U.korcInfo, what: {
          mk: 'На ниту еден од 13-те сајтови на училиштата, градинките и претпријатијата не најдовме изјава за пристапност.',
          en: 'No accessibility statement was found on any of the 13 school, kindergarten and company sites.' } },
        // 66
        { id: 66, station: 'izvestaj', kind: 'mistake', source: s2Orgs, href: U.goce, what: {
          mk: 'На македонски страници стои англиски текст од шаблон, на пример „LOG IN“, „SIGN UP“ и „GO TO MAIN MENU“ (ООУ „Гоце Делчев“), „Read more“ и „Recent Posts“ (ООУ „11 Октомври“) и „Select Date Range“ („Јадро“).',
          en: 'Macedonian pages show English template text, for example “LOG IN”, “SIGN UP” and “GO TO MAIN MENU” (Goce Delčev school), “Read more” and “Recent Posts” (11 Oktomvri school) and “Select Date Range” (Jadro).' } },
        // 67
        { id: 67, station: 'prashaj', kind: 'gap', source: s2Orgs, href: U.kgPage, what: {
          mk: 'За сите три градинки општината дава приватно сандаче (gmail.com или yahoo.com). Такво сандаче како контакт даваат и три училишта на своите сајтови („Киро Глигоров“, „Кочо Рацин“, „Песталоци“) и „Јадро“.',
          en: 'For all three kindergartens the municipality gives a free private mailbox (gmail.com or yahoo.com). The Kiro Gligorov, Kočo Racin and Pestalozzi schools and Jadro also give such a mailbox as their contact on their own sites.' } },
        // 68
        { id: 68, station: 'izvestaj', kind: 'gap', source: withKim(s2Orgs), href: U.goce, what: {
          mk: 'Во текстот на ниту една насловна на 13-те сајтови на училиштата, градинките и претпријатијата не стои бројот за итни случаи 112.',
          en: 'The text of none of the 13 school, kindergarten and company home pages shows the emergency number 112.' } },
        // 69
        { id: 69, station: 'popravi', kind: 'mistake', source: s2Orgs, href: U.pocContact, what: {
          mk: 'Кај претпријатието за паркирање линковите за е-пошта на „Контакт“ и „Често поставувани прашања“ водат кон архива на интернет, а линкот „Контакт центар: 072/251-251“ на врвот го бира бројот 072 253 253, објавен за службата „Пајак“. На „Контакт“ на градинката „Корчагин“ еден линк за телефон е напишан погрешно.',
          en: 'At the parking company, the e-mail links on “Contact” and “Frequent questions” lead to a web archive, and the header link “Contact centre: 072/251-251” dials 072 253 253, the number published for the tow service. On the Korčagin kindergarten’s contact page one telephone link is mistyped.' } },
        // 70
        { id: 70, station: 'prashaj', kind: 'gap', source: withKim(s2Orgs), href: U.miladinovInfo, what: {
          mk: 'Од 14 тела (8 училишта, 3 градинки, 3 друштва) службено лице за информации со име, телефон и е-пошта на страница најдовме кај 3: ООУ „Димитар Миладинов“, ООУ „Св. Кирил и Методиј“ и претпријатието за паркирање. Кај 7 не најдовме лице, а кај градинката „Кочо Рацин“ телефонот има цифра помалку.',
          en: 'Of 14 bodies (8 schools, 3 kindergartens, 3 companies), an information officer with a name, telephone and e-mail on a page was found at 3: the Dimitar Miladinov school, the Sv. Kiril i Metodij school and the parking company. At 7 no officer was found, and at the Kočo Racin kindergarten the telephone is a digit short.' } },
        // 71
        { id: 71, station: 'prashaj', kind: 'gap', source: withKim(s2Orgs), href: U.korcInfo, what: {
          mk: 'Кај ниту едно од 14-те тела не најдовме датирана листа на информации со кои располага. Градинката „Корчагин“, градинката „Кочо Рацин“ и ООУ „Св. Кирил и Методиј“ имаат список без датум, а ООУ „Коле Неделковски“ одлука за листата како датотека.',
          en: 'At none of the 14 bodies was a dated list of the information it holds found. The Korčagin and Kočo Racin kindergartens and the Sv. Kiril i Metodij school have an undated list, and the Kole Nedelkovski school a decision on the list as a file.' } },
        // 72
        { id: 72, station: 'prashaj', kind: 'gap', source: withKim(s2Orgs), href: U.miladinovInfo, what: {
          mk: 'Контакт за заштитено пријавување на неправилности најдовме кај 1 од 14 тела (градинката „Корчагин“). ООУ „Димитар Миладинов“ во својот список кај таа ставка става коса црта.',
          en: 'A contact for protected reporting of wrongdoing was found at 1 of 14 bodies (the Korčagin kindergarten). The Dimitar Miladinov school puts a slash against that item in its own list.' } },
        // 73
        { id: 73, station: 'budzet', kind: 'gap', source: withKim(s2Orgs), href: U.kiroDocs, what: {
          mk: 'Финансиски план не најдовме кај ниту едно од 8-те училишта и 3-те градинки. Завршна сметка за 2025 не најдовме кај ООУ „Песталоци“ (најнова на страницата за документи 2020), ООУ „Коле Неделковски“ (2023), градинката „Корчагин“ (2024) и „Енергија Центар“. Претпријатието за паркирање има и план и сметка.',
          en: 'No financial plan was found at any of the 8 schools or 3 kindergartens. No 2025 final account was found at the Pestalozzi school (newest on its documents page 2020), the Kole Nedelkovski school (2023), the Korčagin kindergarten (2024) or Energija Centar. The parking company has both a plan and accounts.' } },
        // 74
        { id: 74, station: 'budzet', kind: 'gap', source: s2Orgs, href: U.energy, what: {
          mk: 'За „Енергија Центар“ не се објавени ни сметки, ни цени, ни извештај: на сајтот на општината има само опис. „Јадро“ има статут, одбор и стратешки план, но ценовник и годишен извештај не најдовме. Претпријатието за паркирање ги има сите ставки.',
          en: 'For Energija Centar no accounts, prices or report are published: the municipality’s site holds only a description. Jadro has a statute, board and strategic plan, but no price list or annual report was found. The parking company has every item.' } },
        // 75
        { id: 75, station: 'budzet', kind: 'gap', source: s2Page, href: U.pocProc, what: {
          mk: 'Страницата „Јавни набавки“ на претпријатието за паркирање покажува план за набавки за 2019. План или договори за 2025 и 2026 на неа не најдовме.',
          en: 'The parking company’s “Public procurement” page shows a procurement plan for 2019. No plan or contracts for 2025 or 2026 were found on it.' } },
        // 76
        { id: 76, station: 'prashaj', kind: 'gap', source: withKim(s2Orgs), href: U.schoolList, what: {
          mk: 'Осумте училишта објавуваат самоевалуација. На сајтот на општината не ја најдовме за ниту едно.',
          en: 'All eight schools publish a self-evaluation. On the municipality’s site none was found for any of them.' } },
        // 77
        { id: 77, station: 'prashaj', kind: 'gap', source: withKim(s2Orgs), href: U.pestaloci, what: {
          mk: 'Распоред за дополнителна и додатна настава за учебната 2026/2027 не најдовме кај ООУ „Песталоци“ (најнов 2022/2023) и ООУ „Кочо Рацин“ (најнов 2025/2026). Шесте други училишта го имаат.',
          en: 'No timetable of extra classes for 2026/27 was found at the Pestalozzi school (newest 2022/23) or the Kočo Racin school (newest 2025/26). The other six schools have one.' } },
        // 78
        { id: 78, station: 'prashaj', kind: 'gap', source: s2Orgs, href: U.miladinovInfo, what: {
          mk: 'Кај повеќето училишта списокот на вработени дава имиња и функции, но без службена е-пошта или телефон за секого.',
          en: 'At most schools the staff list gives names and roles, with no official e-mail or telephone for each person.' } },
        // 79
        { id: 79, station: 'prashaj', kind: 'record', source: withKim(s2Orgs), href: U.schoolList, what: {
          mk: 'Осумте училишта ја имаат годишната програма за 2026/2027.',
          en: 'All eight schools show their annual programme for 2026/27.' } },
      ],
    },
    {
      id: 'files', title: { mk: 'Прочитани датотеки', en: 'Files read' }, items: [
        // 80
        { id: 80, station: 'budzet', kind: 'gap', source: s2Files, href: U.quarterly, what: {
          mk: 'Четирите квартални извештаи за 2024 се скенирани: ниту на една од 145-те страници нема текст.',
          en: 'The four quarterly reports of 2024 are scans: not one of their 145 pages has any text.' } },
        // 81
        { id: 81, station: 'budzet', kind: 'gap', source: s2Files, href: U.kiroDocs, what: {
          mk: 'Завршните сметки за 2025 на ООУ „Киро Глигоров“ (5 датотеки, 102 страници) и ООУ „11 Октомври“ (5 датотеки, 127 страници) се скенирани без текст. Билансите на ООУ „Гоце Делчев“ може да се пребараат.',
          en: 'The 2025 final accounts of the Kiro Gligorov school (5 files, 102 pages) and the 11 Oktomvri school (5 files, 127 pages) are scans with no text. The Goce Delčev school’s balance sheets can be searched.' } },
        // 82
        { id: 82, station: 'budzet', kind: 'gap', source: s2Files, href: U.pocAccounts, what: {
          mk: 'Финансиските планови на претпријатието за паркирање за 2026 (4 страници) и за 2025 (2 страници) се скенирани без текст.',
          en: 'The parking company’s financial plans for 2026 (4 pages) and 2025 (2 pages) are scans with no text.' } },
        // 83
        { id: 83, station: 'budzet', kind: 'gap', source: { mk: 'преземени датотеки, прочитани 28.12.2026', en: 'downloaded files, read 28 Dec 2026' }, href: U.pocAccounts, what: {
          mk: 'Годишната сметка (5 страници) и годишниот финансиски извештај (3 страници) на претпријатието за паркирање за 2025 се скенирани без текст. Годишните сметки на „Јадро“ за 2024 и 2025 може да се пребараат.',
          en: 'The parking company’s annual account (5 pages) and annual financial report (3 pages) for 2025 are scans with no text. Jadro’s annual accounts for 2024 and 2025 can be searched.' } },
        // 84
        { id: 84, station: 'sovet', kind: 'gap', source: s2Files, href: U.pocRules, what: {
          mk: 'Статутот на претпријатието за паркирање од 2026 (22 страници) е скениран без текст.',
          en: 'The parking company’s 2026 statute (22 pages) is a scan with no text.' } },
        // 85
        { id: 85, station: 'izvestaj', kind: 'gap', source: s2Files, href: U.pocRules, what: {
          mk: 'И други преземени документи се скенирани: трите ценовници на претпријатието за паркирање (30 страници), измената на статутот и извештајот за барањата за информации на ООУ „Киро Глигоров“, правилникот за надоместок на градинката „Кочо Рацин“ и решението за службени лица на ООУ „Коле Неделковски“.',
          en: 'Other downloaded documents are scans too: the parking company’s three price lists (30 pages), the statute amendment and the information-requests report of the Kiro Gligorov school, the fee rulebook of the Kočo Racin kindergarten and the Kole Nedelkovski school’s ruling naming officers.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 86
        { id: 86, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 28.12.2026", en: "tried with the keyboard alone, by a script in a browser, 28 Dec 2026" }, href: "https://www.centar.gov.mk/", what: {
          mk: "Пробано само со тастатура на 28.12.2026. Менито: паѓачките менија не се отвораат ни со стрелка надолу ни со празно место; Enter ја отвора страницата на делот, а Tab оди на следното име. Документот и формуларот за предлог или проблем: на линкот кон службениот гласник и на копчето „Испрати“ не се гледа дека се избрани (ништо не е испратено). Пребарувањето се испраќа со тастатура. Известувањето за колачиња се затвора со тастатура, по 89 притискања на Tab.",
          en: "Tried with the keyboard alone on 28 December 2026. Menu: the drop-down menus open with neither the down arrow nor space; Enter opens the section’s own page, and Tab moves to the next name. Document and the suggestion-or-problem form: the link to the official gazette and the send button show no focus (nothing was sent). The search can be sent with the keyboard. The cookie notice can be closed with the keyboard, after 89 presses of Tab." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 98
        { id: 98, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://www.centar.gov.mk/proekti-ustanovi/urbanizam/formulari-sektor-urbanizam", what: {
          mk: "На страницата со формулари на секторот за урбанизам има 28 датотеки за преземање: 26 во Word или Excel и две во PDF. Дали барањата мора да се донесат лично не е проверено.",
          en: "The urban-planning sector’s forms page has 28 files to download: 26 in Word or Excel and two in PDF. Whether requests must be brought in person was not checked." } },
        // 99
        { id: 99, station: "izvestaj", kind: "mistake", source: { mk: "проверено во прелистувач, по скрипта, 28.12.2026", en: "checked in a browser, by a script, 28 Dec 2026" }, href: "https://www.centar.gov.mk/", what: {
          mk: "На насловната 15 слики што водат до вести имаат опис „1“ и линкот нема друг текст. Читач на екран кажува само „1“, а не за што е веста. Проверено на 28.12.2026.",
          en: "On the home page 15 pictures that lead to news posts have the description “1”, and the link has no other text. A screen reader says only “1”, not what the post is about. Checked on 28 December 2026." } },
      ],
    },
  ],
  walk: [],
  leftOut: [
    { mk: 'Имиња на лица од документите и страниците (службени лица, вработени, потписници).', en: 'Names of people from documents and pages (officials, staff, signatories).' },
  ],
  ideas: [],
}
