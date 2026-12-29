/**
 * What was found on the website of the Municipality of Saraj, in Macedonian and English. First pass written on 18 Dec 2026 by an unattended run
 * (piece 10a) from the pages of saraj.gov.mk read that day (robots.txt obeyed), eight documents downloaded from it (kept outside the project),
 * the automatic checks of that day (kit/audits/saraj-checks.json) and the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, severity.ts and cards.json use it. NOT reviewed by a person.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

export const U = {
  home: 'https://saraj.gov.mk/',
  homeMk: 'https://saraj.gov.mk/?lang=mk',
  kryetariMk: 'https://saraj.gov.mk/kryetari/?lang=mk',
  finance: 'https://saraj.gov.mk/finansat/',
  forms: 'https://saraj.gov.mk/formulare/',
  formsList: 'https://saraj.gov.mk/dokumente-formulare/',
  procurement: 'https://saraj.gov.mk/transparence/',
  report: 'https://saraj.gov.mk/raporto-probleme/',
  report2: 'https://saraj.gov.mk/raporto-problem/',
  gazettes: 'https://saraj.gov.mk/category/gazeta_zyrtare/',
  budget2024: 'https://saraj.gov.mk/wp-content/uploads/2023/12/Buxheti-2024-shqip.pdf',
  final2024: 'https://saraj.gov.mk/wp-content/uploads/2025/10/Llogaria-perfundimtare-2024-.pdf',
  calendar: 'https://saraj.gov.mk/wp-content/uploads/2025/10/Kalendari-Buxhetor.pdf',
  draft2026: 'https://saraj.gov.mk/propozim-buxheti-per-vitin-2026/',
  draft2025: 'https://saraj.gov.mk/propozim-buxheti-2022/',
  draft2026pdf: 'https://saraj.gov.mk/wp-content/uploads/2024/12/buxhet-2026.pdf',
  mislabel: 'https://saraj.gov.mk/wp-content/uploads/2022/02/Statuti-i-Komunes.pdf',
  typography: 'https://saraj.gov.mk/typography/',
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  councillors: 'https://saraj.gov.mk/keshilltaret/',
  kryetari: 'https://saraj.gov.mk/kryetari/',
  missing: 'https://saraj.gov.mk/nuk-ekziston-test-404/',
}

const pdf = { mk: 'документите преземени од сајтот и читани, 18.12.2026', en: 'documents downloaded from the site and read, 18 Dec 2026' }
const page = { mk: 'страницата проверена, 18.12.2026', en: 'page checked, 18 Dec 2026' }
const list = { mk: 'списокот на страници на сајтот и страниците отворени, 18.12.2026', en: 'the site’s page list and the pages opened, 18 Dec 2026' }
const auto = { mk: 'автоматска проверка во прелистувач (axe-core 4.14.1), 18.12.2026', en: 'automatic check in a browser (axe-core 4.14.1), 18 Dec 2026' }
const head = { mk: 'проверка на адресите и заглавијата, 18.12.2026', en: 'check of addresses and headers, 18 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 18.12.2026', en: 'e-nabavki.gov.mk, 18 Dec 2026' }
const net = { mk: 'барањата на страницата во прелистувач, 18.12.2026', en: 'the page’s requests in a browser, 18 Dec 2026' }

export const FINDINGS: Findings = {
  withdrawn: [26], // both changes stand on the portal under the motor-oil part, the first with the fuel part’s exact amount (24 Dec 2026)
  areas: AREAS,
  coverage: { A: 'partial', B: 'partial', C: 'partial', D: 'not-yet', E: 'partial', F: 'partial', G: 'not-yet', H: 'partial', I: 'partial', J: 'partial', K: 'partial', L: 'not-yet', M: 'partial', N: 'partial' },
  scope: { mk: 'Сајтот на Општина Сарај и осум документи од неа, проверени на 18.12.2026, како и националниот портал за набавки. Јавните претпријатија не се проверени; сајтовите на училиштата се проверени на 20.12.2026 само за табелата за училиштата. Сајтот е на албански со верзија на македонски.', en: 'The website of the Municipality of Saraj and eight documents from it, checked on 18 Dec 2026, and the national procurement portal. Public companies were not checked; the schools’ sites were checked on 20 Dec 2026 for the schools table only. The site is in Albanian, with a Macedonian version.' },
  key: [],
  keyPhysical: [],
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 1
        { id: 1, station: 'budzet', kind: 'gap', source: pdf, href: U.budget2024, what: {
          mk: 'Буџетот за 2024 (19 страници), најновиот на списокот „Буџет“ на сајтот, е скениран документ: на ниту една од 19-те страници нема текст што се пребарува. Скениран е и буџетскиот календар (1 страница). Предлог-буџетот за 2026 (6 страници) има текст, но при извлекување на текстот буквите се нечитливи („T~“ за „të“). Македонската верзија на менито води до друга датотека за буџетот за 2024, која не ја прочитавме. Не го прочитавме ни македонскиот предлог-буџет за 2026.',
          en: 'The 2024 budget (19 pages), the newest on the site’s “Budget” list, is a scanned document: not one of its 19 pages has searchable text. The budget calendar (1 page) is scanned too. The 2026 draft budget (6 pages) has text, but when the text is copied out the letters come out broken (“T~” for “të”). The Macedonian menu leads to a different file for the 2024 budget, which we did not read. We did not read the Macedonian 2026 draft either.' } },
        // 2
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.final2024, what: {
          mk: 'Завршната сметка за 2024 (6 страници), најновата на албанскиот список (на македонскиот список најновата е за 2021), е скениран документ: на ниту една страница нема текст што се пребарува.',
          en: 'The 2024 final account (6 pages), the newest on the Albanian list (on the Macedonian list the newest is for 2021), is a scanned document: no page has searchable text.' } },
        // 3
        { id: 3, station: 'budzet', kind: 'gap', source: list, href: U.finance, what: {
          mk: 'Списокот „Буџет“ во менито завршува со буџетот за 2024. Донесен буџет за 2025 или 2026 не најдовме на сајтот. Предлозите за 2025 (16.12.2024) и 2026 (19.12.2025) се објавени како вести, а списокот на завршни сметки завршува со 2024 на албанската верзија и со 2021 на македонската. Страницата „Финансии“ сама е празна. Од 2025 и 2026 најдовме еден службен гласник, бр. 33 од 19.2.2025, и во неговата содржина нема буџет.',
          en: 'The “Budget” list in the menu ends with the 2024 budget. We found no adopted budget for 2025 or 2026 on the site. The drafts for 2025 (16 Dec 2024) and 2026 (19 Dec 2025) are news posts, and the list of final accounts ends with 2024 in the Albanian version and with 2021 in the Macedonian one. The “Finance” page itself is empty. For 2025 and 2026 we found one official gazette, no. 33 of 19 Feb 2025, and its table of contents lists no budget.' } },
        // 4
        { id: 4, station: 'budzet', kind: 'mistake', source: pdf, href: U.mislabel, what: {
          mk: 'Во менито, ставката „Llogaria Përfundimtare 2018“ (завршна сметка за 2018) отвора документ од 2 страници со текст на Статутот на општината, а не завршна сметка.',
          en: 'In the menu, the entry “Llogaria Përfundimtare 2018” (final account 2018) opens a 2-page document containing text of the municipality’s Statute, not a final account.' } },
        // 5
        { id: 5, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'Националниот портал за набавки води 91 склучен договор на Општина Сарај, вкупно околу 919 милиони денари (од 2023 наваму). Страницата „Јавни набавки“ на сајтот на општината има четири наслови на јазичиња (планирани и објавени огласи, склучени и реализирани договори) без ниту една содржина под нив.',
          en: 'The national procurement portal lists 91 concluded contracts for the Municipality of Saraj, about 919 million denars in all (from 2023 on). The “Public procurement” page on the municipality’s own site has four tab titles (planned and published notices, signed and completed contracts) with no content under any of them.' } },
      ],
    },
    {
      id: 'decisions', title: { mk: 'Одлуки и Совет', en: 'Decisions and the Council' }, items: [
        // 6
        { id: 6, station: 'sovet', kind: 'gap', source: list, href: U.gazettes, what: {
          mk: 'Категоријата „Gazeta zyrtare“ има 43 објави на списокот (бројачот на категоријата покажува 47). Најновата е „Gazeta zyrtare nr. 33“ од 19.2.2025; за 2026 нема ниту една.',
          en: 'The category “Gazeta zyrtare” (official gazette) lists 43 posts (the category’s own counter shows 47). The newest is “Gazeta zyrtare no. 33” of 19 Feb 2025; there is none for 2026.' } },
        // 7
        { id: 7, station: 'sovet', kind: 'gap', source: list, href: U.councillors, what: {
          mk: 'Не најдовме дневен ред, записник или снимка од седница на Советот. За седниците има само кратки вести („Sot u mbajt mbledhja e 30-të e këshillit komunal“). Менито „Këshilli“ има советници, надлежности, комисии и деловник.',
          en: 'We found no agenda, minutes or recording of a Council session. Sessions appear only as short news items (“Sot u mbajt mbledhja e 30-të e këshillit komunal”). The “Këshilli” menu has the councillors, powers, committees and rules of procedure.' } },
      ],
    },
    {
      id: 'websites', title: { mk: 'Сајтот', en: 'The website' }, items: [
        // 8
        { id: 8, kind: 'mistake', source: list, href: U.forms, what: {
          mk: 'Пет објавени страници немаат текст: „Финансии“, „Формулари“, „Јавно претпријатие“ („Ndërmarja Publike Komunale“), „Потенцијалот на општината“ и „Детален урбанистички план“. „Финансии“ и „Формулари“ ги отворивме. Седум страници од темата на сајтот (Typography, Shortcodes, Masonry, Grid, Relax, „Homepage 2“ и „home-2“) се исто така јавни.',
          en: 'Five published pages have no text: “Finansat” (Finance), “Formulare” (Forms), “Ndërmarja Publike Komunale” (public utility company), “Potenciali i komunës” and “Plani detajor urbanistik”. We opened “Finansat” and “Formulare”. Seven pages of the site’s theme (Typography, Shortcodes, Masonry, Grid, Relax, “Homepage 2” and “home-2”) are public as well.' } },
        // 9
        { id: 9, kind: 'mistake', source: net, href: U.kryetari, what: {
          mk: 'На дното на внатрешните страници што ги отворивме (не и на насловната) стои англиска порака од додаток: „Please set your weather API key“, со линк до управувачкиот дел на сајтот (wp-admin).',
          en: 'At the foot of the inner pages we opened (not the home page) there is an English message from a plugin: “Please set your weather API key”, with a link to the site’s administration area (wp-admin).' } },
        // 10
        { id: 10, station: 'izvestaj', kind: 'mistake', source: page, href: U.report, what: {
          mk: 'Страницата „Raporto probleme“ го содржи само кодот на формуларот во наводници што не се правилни ([contact-form-7 id=”1647” …]), па формуларот не се прикажува. Втора страница, „Raporto problem“, има формулар (име, телефон, место, опис); до неа води само слика на насловната (линк без текст; ознаката на сликата е името на датотеката „raporto_final2“), а не ставка во главното мени. Никаде не се прикажува што било со пријавата.',
          en: 'The page “Raporto probleme” contains only the form’s code in the wrong kind of quotation marks ([contact-form-7 id=”1647” …]), so the form does not appear. A second page, “Raporto problem”, has a form (name, telephone, place, description); the only link we found to it is a picture on the home page (a link with no text; the picture’s label is its file name, “raporto_final2”), not an entry in the main menu. Nothing shows what became of a report.' } },
        // 11
        { id: 11, kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'Автоматската проверка во прелистувач најде пропусти во пристапноста на сите пет тестирани страници: прекршени се 10 правила на насловната (2 критични) и 13 на секоја од четирите внатрешни. Меѓу нив: линкови без име (17 на насловната, меѓу нив сликите што водат до е-услугите), поле за пребарување без ознака, нема главен наслов (h1) на насловната и вграден прекинувач на зумирање.',
          en: 'The automatic browser check found accessibility-rule failures on all five pages tested: 10 rules on the home page (2 critical) and 13 on each of the four inner pages. Among them: links with no name (17 on the home page, among them the pictures that lead to e-services), a search box with no label, no main heading (h1) on the home page, and a setting that blocks zooming.' } },
        // 12
        { id: 12, kind: 'gap', source: page, href: U.home, what: {
          mk: 'Не најдовме изјава за пристапност на насловната, а во кодот на насловната нема ниту еден збор од таа област.',
          en: 'We found no accessibility statement. The home page’s code contains no word on the subject.' } },
        // 13
        { id: 13, kind: 'mistake', source: net, href: U.home, what: {
          mk: 'Насловната пренесува од 5,2 MB (139 барања) до 7,5 MB (183 барања): две мерења истиот ден дадоа различни износи.',
          en: 'The home page transfers from 5.2 MB (139 requests) to 7.5 MB (183 requests): two measurements on the same day gave different amounts.' } },
        // 14
        { id: 14, kind: 'mistake', source: page, href: U.homeMk, what: {
          mk: 'На македонската насловна три збора мешаат латинични и кирилични букви: „Галеријa“ (со латинско „a“), „Eколошки“ и „Aкциски“ (со латинска прва буква). Пребарувањето по овие зборови ги пропушта.',
          en: 'On the Macedonian home page three words mix Latin and Cyrillic letters: “Галеријa” (Latin “a”), “Eколошки” and “Aкциски” (Latin first letter). A search for these words misses them.' } },
        // 15
        { id: 15, kind: 'mistake', source: page, href: U.kryetariMk, what: {
          mk: 'На внатрешните македонски страници остануваат англиски текстови од шаблонот: „Home“ во патеката (страниците за градоначалникот и „Rreth nesh“) и датум „July 10, 2024“ (страницата за градоначалникот). На македонската насловна ги нема.',
          en: 'On the inner Macedonian pages English template text remains: “Home” in the breadcrumb (the mayor’s page and “Rreth nesh”) and the date “July 10, 2024” (the mayor’s page). The Macedonian home page does not have them.' } },
        // 16
        { id: 16, kind: 'gap', source: page, href: U.home, what: {
          mk: 'Не најдовме на насловната број 112, ниту предупредување или информација за итни случаи.',
          en: 'We found no 112 number, warning or emergency information on the home page.' } },
        // 17
        { id: 17, kind: 'mistake', source: net, href: U.home, what: {
          mk: 'Насловната, при отворање, праќа барања до Facebook (connect.facebook.net, www.facebook.com и неколку fbcdn адреси, вкупно околу 30) и до Google Fonts; со прелистувачот никој ништо не избра.',
          en: 'On opening, the home page sends requests to Facebook (connect.facebook.net, www.facebook.com and several fbcdn addresses, about 30 in all) and to Google Fonts; nobody had chosen anything in the browser.' } },
        // 18
        { id: 18, kind: 'gap', source: head, href: U.home, what: {
          mk: 'Сајтот не праќа Strict-Transport-Security, Content-Security-Policy и Referrer-Policy.',
          en: 'The site does not send Strict-Transport-Security, Content-Security-Policy or Referrer-Policy.' } },
        // 19
        { id: 19, kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'На насловната 17 линкови немаат име, меѓу нив сликите што водат до е-услугите (катастар, градежна дозвола, градежно земјиште, е-урбанизам и е-набавки); покрај нив има и текстуални линкови со имиња. На секоја од четирите внатрешни страници по 4 линка и копчето за пребарување немаат име. Читач на екран ги чита како „линк“ или „копче“ без назив. Двата линка за јазик имаат иста ознака, „Switch to“, без да кажат кој јазик.',
          en: 'On the home page 17 links have no name, among them the pictures that lead to e-services (cadastre, building permit, building land, e-urbanism and e-procurement); text links with names stand beside them. On each of the four inner pages 4 links and the search button have no name. A screen reader announces them as “link” or “button” with no name. The two language links have the same label, “Switch to”, with no language named.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 20
        { id: 20, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://saraj.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: подменито се отвора кога ќе се избере неговото име, но на ставките во него не се гледа која е избрана. На линкот кон Статутот и на копчето „Submit“ во формуларот „Прашање за градоначалникот“ не се гледа дека се избрани (ништо не е испратено). Пребарувањето успеа. Известување за колачиња не се појави.",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: a submenu opens when its name is chosen, but nothing shows which of its entries is chosen. The link to the Statute and the “Submit” button of the “Question for the mayor” form show no focus (nothing was sent). The search worked. No cookie notice appeared." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 30
        { id: 30, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://saraj.gov.mk/", what: {
          mk: "Квартални извештаи за извршување на буџетот не најдовме: ги нема во менито, на прочитаните страници, ни во објавите од декември 2022 наваму. Проверено на 22.12.2026.",
          en: "No quarterly reports on carrying out the budget were found: not in the menu, on the pages read or in the posts since December 2022. Checked on 22 December 2026." } },
        // 31
        { id: 31, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://saraj.gov.mk/", what: {
          mk: "Страница со отворени податоци не најдовме на сајтот. Општината е меѓу организациите на националниот портал data.gov.mk, но таму нема ниту една збирка податоци. Проверено на 28.12.2026.",
          en: "No open-data page was found on the site. The municipality is among the organisations on the national portal data.gov.mk, but has no dataset there. Checked on 28 December 2026." } },
        // 32
        { id: 32, station: "izvestaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://saraj.gov.mk/", what: {
          mk: "Страница за пријавување корупција не најдовме. Документите за интегритет што ги најдовме се план за ризици и политика за интегритет. Проверено на 22.12.2026.",
          en: "No page for reporting corruption was found. The integrity documents we found are a risk plan and an integrity policy. Checked on 22 December 2026." } },
        // 33
        { id: 33, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 22.12.2026", en: "checked on the schools’ websites, 22 Dec 2026" }, href: "https://saraj.gov.mk/", what: {
          mk: "На шест од деветте училишта во Сарај не најдовме контакт за заштитено пријавување на прочитаните страници. Сајтовите на другите три не се отвораат. Поединечно е во табелата за училиштата.",
          en: "At six of the nine schools in Saraj no contact for protected reporting was found on the pages read. The sites of the other three do not open. Each one is in the schools table." } },
        // 34
        { id: 34, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://saraj.gov.mk/pyetje-per-kryetarin/", what: {
          mk: "На „Pyetje për Kryetarin“ може да се испрати прашање до градоначалникот, но објавени прашања и одговори не најдовме. Проверено на 22.12.2026.",
          en: "A question to the mayor can be sent on “Pyetje për Kryetarin”, but no published questions and answers were found. Checked on 22 December 2026." } },
        // 35
        { id: 35, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://saraj.gov.mk/dokumente-formulare/", what: {
          mk: "Страницата со формулари ги нуди барањата како датотеки за преземање (PDF и Word). Дали мора да се донесат лично не е проверено.",
          en: "The forms page offers the requests as files to download (PDF and Word). Whether they must be brought in person was not checked." } },
        // 36
        { id: 36, station: "sovet", kind: "mistake", source: { mk: "прочитана датотека, 22.12.2026", en: "the file was read, 22 Dec 2026" }, href: "https://saraj.gov.mk/wp-content/uploads/2023/09/Деловник-за-работа-на-Совет-Rregullore-per-punen-e-Keshillit-1.pdf", what: {
          mk: "Деловникот за работа на Советот е датотека од 30 страници на македонски и албански. Ниту една страница нема текст што се пребарува: тоа се слики од печатен документ. Датотеката е голема 21 MB. Прочитано на 22.12.2026.",
          en: "The Council’s Rules of Procedure are a file of 30 pages in Macedonian and Albanian. No page has searchable text: they are pictures of a printed document. The file is 21 MB. Read on 22 December 2026." } },
      ],
    },
  ],
  walk: [], leftOut: [], ideas: [],
}
