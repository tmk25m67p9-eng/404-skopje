/**
 * What was found on the websites of the Municipality of Gazi Baba, in Macedonian and English. DRAFTED by an unattended run on 18 Dec 2026 (piece 8a):
 * NOT reviewed by a person. Sources: the pages of gazibaba.gov.mk and business.gazibaba.gov.mk opened on 18 Dec 2026 (one request a second,
 * robots.txt obeyed), the documents downloaded that day (counted, not kept), the automatic reading of the same day (kit/audits/gazibaba*.json) and
 * the national procurement portal (contracts.json). A finding's number is permanent (its id); register.ts, severity.ts, cards.json and certainty use it.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const G = 'https://gazibaba.gov.mk'
const B = 'https://business.gazibaba.gov.mk'
export const U = {
  home: `${G}/`,
  organogram: `${G}/organogram/`,
  committees: `${G}/komisii-pri-sovetot/`,
  finprog: `${G}/programi-finansiski-prashanja/`,
  reports: `${G}/otcheti-na-rabotenjeto/`,
  mayorForm: `${G}/prashane-do-gradonachalnik/`,
  budgetPdf: `${B}/media/PDF/budzet/2026/01_Budzet2026_Binder.pdf`,
  budget2026: `${B}/mk/finansii-i-budget/budzet-na-ogb/228-budzet-2026`,
  procurement: `${G}/javni-nabavki/`,
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  infoList: `${G}/wp-content/uploads/2023/04/lista_informacii_od_javen_karakter.pdf`,
  access: `${G}/sloboden-pristap-do-informacii/`,
  minutes: `${G}/zapisnici-od-sednici/`,
  gazette: `${G}/sluzhben-glasnik/`,
  school25: `${G}/25-maj/`,
  consultation: `${G}/transparentnosta-otchetnosta-i-odgovornosta-kon-graganite-ne-se-samo-zborovi-tuku-principi-po-koi-se-vodime/`,
  schools: `${G}/jp-i-institutsii-na-ogb/`,
  statute: 'https://www.gazibaba.gov.mk/wp-content/uploads/2023/05/statut_ogb_precisten_tekst_maj_2023.pdf',
}
const brw = { mk: "проверено во прелистувач, 18.12.2026", en: "checked in a browser, 18 Dec 2026" }
const pdf = { mk: "документите преземени и читани, 18.12.2026", en: "documents downloaded and read, 18 Dec 2026" }
const auto = { mk: "автоматска проверка во прелистувач (axe-core) и преку јавниот API на сајтот, 18.12.2026", en: "automatic check in a browser (axe-core) and through the site’s public API, 18 Dec 2026" }
const head = { mk: "проверка на заглавија, 18.12.2026", en: "header check, 18 Dec 2026" }
const portal = { mk: "e-nabavki.gov.mk, 28.12.2026", en: "e-nabavki.gov.mk, 28 Dec 2026" }

export const FINDINGS: Findings = {
  withdrawn: [28], // accurate, but it showed no problem (24 Dec 2026)
  areas: AREAS,
  // how far the yardstick (docs/BENCHMARK.md) has been run: only the home pages and the pages cited here
  coverage: { A: 'partial', B: 'partial', C: 'partial', D: 'partial', E: 'partial', F: 'partial', G: 'partial', H: 'partial', I: 'partial', J: 'partial', K: 'partial', L: 'not-yet', M: 'partial', N: 'partial' },
  scope: {
    mk: 'Сајтот на Општина Гази Баба, сајтот „Бизнис инфо центар“ (business.gazibaba.gov.mk), преземени документи на општината и националниот портал за набавки. Секој наод има извор. Имиња на приватни лица не објавуваме.',
    en: 'The website of the Municipality of Gazi Baba, the “Business info centre” site (business.gazibaba.gov.mk), documents downloaded from the municipality and the national procurement portal. Every finding has a source. We don’t publish private individuals’ names.',
  },
  key: [],
  keyPhysical: [],
  groups: [
    { id: "site", title: { mk: "Сајтот", en: "The website" }, items: [
      { id: 1, kind: "mistake", source: brw, href: U.home, what: {
        mk: "На секоја од 36-те страници на сајтот што ги отворивме има, по крајот на кодот на страницата, скриен блок (display:none) со 19 линкови до 19 непознати надворешни сајтови. Текстот на линковите се зборови за онлајн коцкање на индонезиски („situs togel“, „toto slot“). Посетителот не го гледа блокот, а пребарувачите го читаат. Страниците со грешка „404“ го немаат.",
        en: "On each of the 36 pages of the site that we opened there is, after the end of the page’s code, a hidden block (display:none) of 19 links to 19 unrelated outside websites. The link texts are words for online gambling in Indonesian (“situs togel”, “toto slot”). A visitor does not see the block, but search engines read it. The “404” error pages do not have it." } },
      { id: 2, kind: "mistake", source: brw, href: U.home, what: {
        mk: "Три линка од менито на насловната не се отвораат и покажуваат „404“: „Секретар“, една страница „Раководител“ (сектор за комунални работи, градежништво и сообраќај) и „Регулатива ОУ и ДГ“ (регулатива за училиштата и градинките). Од 80-те линкови до истиот сајт што ги проверивме на насловната, 3 не се отвораат.",
        en: "Three links in the home-page menu do not open and show “404”: “Secretary”, one “Head” page (the sector for communal works, building and traffic) and “Regulations for schools and kindergartens”. Of the 80 links to the same site that we checked on the home page, 3 do not open." } },
      { id: 3, kind: "mistake", source: brw, href: U.organogram, what: {
        mk: "Четири страници од менито се празни: „Органограм“, „Јавни набавки“ (од секторот за финансиски прашања), „Спорт“ и „Млади/НВО“. Покажуваат само долниот дел на сајтот. „Јавни набавки“ од насловната води на друга страница, која има документи.",
        en: "Four pages in the menu are empty: “Organogram”, “Public procurement” (under the finance sector), “Sport” and “Youth/NGOs”. They show only the footer of the site. The “Public procurement” link on the home page leads to a different page, which has documents." } },
      { id: 4, kind: "mistake", source: brw, href: U.committees, what: {
        mk: "Во кодот на страницата „Комисии при советот“ стои пробен наслов на англиски, „This is the title“, над списокот на комисии. Во прелистувач не го видовме на екранот, но е дел од текстот на страницата и може да го чита читач на екран.",
        en: "The code of the page “Council committees” holds a placeholder heading in English, “This is the title”, above the list of committees. We did not see it on screen in a browser, but it is part of the page’s text and a screen reader may read it." } },
      { id: 5, kind: "gap", source: brw, href: U.finprog, what: {
        mk: "Страницата „Програми“ на секторот за финансиски прашања покажува „Буџет на ОГБ за 2023“ и две одлуки за 2023 како најнови. Актуелниот буџет за 2026 е на друг сајт (business.gazibaba.gov.mk), до кој води копчето „Буџет“ во менито.",
        en: "The “Programmes” page of the finance sector shows “Budget of the municipality for 2023” and two 2023 decisions as the newest items. The current 2026 budget is on another site (business.gazibaba.gov.mk), which the “Budget” menu item leads to." } },
      { id: 6, kind: "gap", source: brw, href: U.reports, what: {
        mk: "Страницата „Отчети на работењето“ на градоначалникот има два извештаја: „Отчет 2021-2022“ и „Отчет 2021-2023“. Датотеката е качена во март 2023. Нема извештај за подоцнешни години.",
        en: "The mayor’s page “Reports on the work” has two reports: “Report 2021-2022” and “Report 2021-2023”. The file was uploaded in March 2023. There is no report for later years." } },
      { id: 7, kind: "gap", source: { mk: "проверено во прелистувач, 28.12.2026", en: "checked in a browser, 28 Dec 2026" }, href: U.home, what: {
        mk: "Јазичното мени на насловната е додаток на Google Translate со 42 јазика за избор. Не најдовме страници на англиски пишувани од општината. Сајтот „Бизнис инфо центар“ има англиска верзија (/en/).",
        en: "The language menu on the home page is a Google Translate add-on with 42 languages to choose from. We found no English pages written by the municipality. The “Business info centre” site has an English version (/en/)." } },
      { id: 8, kind: "mistake", source: auto, href: U.home, what: {
        mk: "На насловната, автоматската проверка (axe-core 4.14.1) нарушува 16 правила, од кои 8 се „сериозни“ или „критични“: премала контраст на боите (13 места), линкови без име (39), премали допирни површини (22), копчиња во копчиња (10) и слика без опис (1). Четири други страници од сајтот нарушуваат по 11 правила. Сајтот „Бизнис инфо центар“ нарушува 5 или 6.",
        en: "On the home page the automatic check (axe-core 4.14.1) breaks 16 rules, 8 of them rated “serious” or “critical”: too little colour contrast (13 places), links without a name (39), touch targets that are too small (22), buttons inside buttons (10) and a picture without a description (1). Four other pages of the site break 11 rules each. The “Business info centre” site breaks 5 or 6." } },
      { id: 9, kind: "mistake", source: auto, href: U.home, what: {
        mk: "На насловната, 39 линкови немаат име што го чита читач на екран и една слика нема опис. Во библиотеката на сајтот, од прочитаните 7.242 од 7.995 датотеки, 4.763 од 4.819 слики немаат опис (alt текст).",
        en: "On the home page, 39 links have no name that a screen reader can read and one picture has no description. In the site’s media library, of the 7,242 of 7,995 files read, 4,763 of 4,819 pictures have no description (alt text)." } },
      { id: 10, kind: "mistake", source: auto, href: U.home, what: {
        mk: "Насловната пренесува околу 7,7 MB низ 167 барања и се вчита за 5 до 6 секунди на оваа врска. Правилото е најмногу 3 MB.",
        en: "The home page transfers about 7.7 MB in 167 requests and loaded in 5 to 6 seconds on this connection. The rule is 3 MB at most." } },
      { id: 11, kind: "gap", source: brw, href: U.home, what: {
        mk: "Не најдовме изјава за пристапност ниту начин да се пријави пречка: ниту во долниот дел („Услови за користење“, „Импресум“, „Сајт мапа“), ниту во менито. Насловната вчитува надворешна алатка за пристапност (cdn.userway.org).",
        en: "We found no accessibility statement and no way to report a barrier: not in the footer (“Terms of use”, “Imprint”, “Site map”) and not in the menu. The home page loads an outside accessibility tool (cdn.userway.org)." } },
      { id: 12, kind: "gap", source: head, href: U.home, what: {
        mk: "Сајтот gazibaba.gov.mk и сајтот business.gazibaba.gov.mk не испраќаат заглавија за заштита на прелистувачот: недостасуваат Strict-Transport-Security и Content-Security-Policy.",
        en: "gazibaba.gov.mk and business.gazibaba.gov.mk do not send the browser-protection headers: Strict-Transport-Security and Content-Security-Policy are missing." } },
      { id: 13, kind: "gap", source: { mk: "автоматска проверка во прелистувач (axe-core) и преку јавниот API на сајтот, 28.12.2026", en: "automatic check in a browser (axe-core) and through the site’s public API, 28 Dec 2026" }, href: U.home, what: {
        mk: "Насловната вчитува код и фонтови од надворешни мрежи (Google Translate, Google Fonts, cdn.userway.org) и слики од YouTube. Банер за колачиња не видовме. Не најдовме реклами ниту алатки за следење.",
        en: "The home page loads code and fonts from outside networks (Google Translate, Google Fonts, cdn.userway.org) and pictures from YouTube. We saw no cookie banner. We found no advertising or tracking." } },
      { id: 14, kind: "gap", source: { mk: "страниците, прочитани на 18.12.2026 и одново на 24.12.2026", en: "the pages, read on 18 Dec 2026 and again on 24 Dec 2026" }, href: U.mayorForm, what: {
        mk: "Во формуларот „Прашање до градоначалникот“ задолжителни се името и е-поштата, а има и полиња за адреса, телефон, образование и работен статус. Во контакт-формуларот задолжителни се името и е-поштата. Не најдовме известување за приватност на овие страници. Според Законот за заштита на личните податоци (чл. 17), тој што собира податоци во тој момент кажува, меѓу другото, кој е, зошто ги собира и колку долго ги чува, освен ако лицето веќе го знае тоа. Страницата за лицето за лични податоци нуди закон и решение, не известување за формулар.",
        en: "The “Question to the mayor” form requires a name and an e-mail, and also has fields for address, telephone, education and employment status. The contact form requires a name and an e-mail. We found no privacy notice on these pages. Under the Law on Personal Data Protection (Art. 17), whoever collects data says at that moment, among other things, who they are, why they collect it and how long they keep it, unless the person already knows. The page for the personal-data officer offers a law and a decision, not a notice for a form." } },
    ] },
    { id: "money", title: { mk: "Пари и набавки", en: "Money and procurement" }, items: [
      { id: 15, kind: "gap", source: pdf, href: U.budgetPdf, what: {
        mk: "Буџетот за 2026 (71 страница, донесен на 24.12.2025) е објавен на сајтот „Бизнис инфо центар“. На екранот страниците се на кирилица, но на 48 од 71 страница текстот запишан во датотеката е со латинични кодови од стар фонт („SOVET NA OP{TINA“, „PLATI I NADOMESTOCI“), па пребарување на македонски не ги наоѓа, а читачите на екран го читаат кодот. Целосно на кирилица се запишани само 11 страници (меѓу нив образложението); на уште 11 описите се на кирилица, а дел од текстот е со кодови.",
        en: "The 2026 budget (71 pages, adopted on 24 Dec 2025) is published on the “Business info centre” site. On screen its pages show Cyrillic, but on 48 of its 71 pages the text stored in the file is Latin codes from an old font (“SOVET NA OP{TINA”, “PLATI I NADOMESTOCI”), so a search in Macedonian does not find it, and screen readers read the codes. Only 11 pages are stored wholly as Cyrillic text (the explanation among them); on 11 more the descriptions are in Cyrillic and part of the text is codes." } },
      { id: 16, kind: "record", source: brw, href: U.budget2026, what: {
        mk: "Буџетот и завршната сметка се објавени, на сајтот „Бизнис инфо центар“, не на главниот сајт. Страницата за 2026 нуди буџет, граѓански буџет (21 страница, на кирилица), првиот и вториот квартален извештај, два ребаланси и четири пренамени; страницата за 2025 има и завршна сметка и годишен извештај. Страници има од 2006.",
        en: "The budget and the final account are published, on the “Business info centre” site, not on the main site. The 2026 page offers the budget, a citizens’ budget (21 pages, in Cyrillic), the first and second quarterly reports, two revisions and four reallocations; the 2025 page also has a final account and an annual report. There are pages back to 2006." } },
      { id: 17, kind: "gap", source: brw, href: U.budget2026, what: {
        mk: "Страницата за буџетот за 2026 нуди првиот и вториот квартален извештај (вториот е од јули 2026), а третиот не. Страницата за 2025 ги нуди сите четири.",
        en: "The 2026 budget page offers the first and second quarterly reports (the second is dated July 2026) but not the third. The 2025 page offers all four." } },
      { id: 18, kind: "gap", source: brw, href: U.procurement, what: {
        mk: "Страницата „Јавни набавки“ ги нуди годишните планови за 2023 и 2024 и индикаторите за 2023. Нема план за 2025 или 2026 ниту договори. Договорите се на националниот портал.",
        en: "The “Public procurement” page offers the annual plans for 2023 and 2024 and the indicators for 2023. There is no plan for 2025 or 2026 and no contracts. The contracts are on the national portal." } },
      { id: 19, kind: "record", source: portal, href: U.portal, what: {
        mk: "На националниот портал за набавки има 303 договори на Општина Гази Баба од 15.2.2023 до 24.12.2026, вкупно околу 2.299 милиони денари (вредност според порталот). Порталот означува 4 од нив, вредни околу 40,6 милиони денари, како раскинати (проверено на 28.12.2026); и тие се во збирот.",
        en: "The national procurement portal lists 303 contracts of the Municipality of Gazi Baba from 15 Feb 2023 to 24 Dec 2026, about 2,299 million denars in all (value as the portal shows it). The portal marks 4 of them, worth about 40.6 million denars, as terminated (checked on 28 Dec 2026); they are included in the total." } },
    ] },
    { id: "rights", title: { mk: "Право на информација", en: "The right to know" }, items: [
      { id: 20, kind: "gap", source: pdf, href: U.infoList, what: {
        mk: "Листата на информации од јавен карактер е усвоена на 14-тата седница на 27.2.2014 и се повикува на законот во верзии од 2006, 2008 и 2010. Датотеката е качена на сајтот во април 2023. Пребарлива е (2 страници).",
        en: "The list of public information was adopted at the 14th session on 27 Feb 2014 and refers to the law in versions of 2006, 2008 and 2010. The file was uploaded to the site in April 2023. It can be searched (2 pages)." } },
      { id: 21, kind: "gap", source: pdf, href: U.access, what: {
        mk: "Сите четири годишни извештаи за барањата за информации што ги најдовме на страницата (за 2022, 2023, 2024 и 2025; по 2 или 3 страници) се скенирани без текст што може да се пребара или копира.",
        en: "All four annual reports on requests for information that we found on the page (for 2022, 2023, 2024 and 2025; 2 or 3 pages each) are scans with no text that can be searched or copied." } },
    ] },
    { id: "decisions", title: { mk: "Одлуки", en: "Decisions" }, items: [
      { id: 22, kind: "gap", source: brw, href: U.minutes, what: {
        mk: "Страницата „Записници од седници“ за мандатот 2025-2029 запира на 18-та седница (одржана на 14.10.2026). Страницата „Архива на седници“ има и 19-та седница, а „Материјали за советници“ има материјали за 22-ра седница. Записникот од 18-та седница (5 страници) се пребарува.",
        en: "The “Minutes of sessions” page for the 2025-2029 term stops at the 18th session (held on 14 Oct 2026). The “Archive of sessions” page also lists a 19th session, and “Materials for councillors” has materials for the 22nd. The minutes of the 18th session (5 pages) can be searched." } },
      { id: 23, kind: "record", source: brw, href: U.gazette, what: {
        mk: "Службениот гласник на општината е објавен: за 2026 броевите од 1 до 15, а за 2025 до број 22 и регистар. Читан е само списокот, не и содржината.",
        en: "The municipality’s Official Gazette is published: issues 1 to 15 for 2026, and up to issue 22 and a register for 2025. Only the list was read, not the issues." } },
      { id: 24, kind: "record", source: pdf, href: U.statute, what: {
        mk: "Статутот на општината (пречистен текст од мај 2023, 24 страници) е објавен и се пребарува на кирилица.",
        en: "The municipality’s Statute (consolidated text of May 2023, 24 pages) is published and can be searched in Cyrillic." } },
      { id: 29, kind: "record", source: brw, href: U.consultation, what: {
        mk: "Во вест од 15.12.2026 општината пишува дека за буџетот за 2027 одржала пет граѓански форуми и примила 364 предлози по електронски пат, кои ги вградила во нацрт-секторските програми.",
        en: "In a news post of 15 Dec 2026 the municipality writes that for the 2027 budget it held five citizens’ forums and received 364 proposals by electronic means, which it built into the draft sector programmes." } },
    ] },
    { id: "schools", title: { mk: "Училишта и градинки", en: "Schools and kindergartens" }, items: [
      { id: 25, kind: "mistake", source: brw, href: U.school25, what: {
        mk: "На страницата на ОУ „25 Мај“ на сајтот на општината, линкот „Веб портал“ води до grigorprlicev.edu.mk, сајтот на ОУ „Глигор Прличев“, чија страница го има истиот линк. Е-поштата на ОУ „25 Мај“ на истата страница е info@25maj.edu.mk.",
        en: "On the page of the “25 Maj” primary school on the municipality’s site, the “Web portal” link leads to grigorprlicev.edu.mk, the site of the “Gligor Prlicev” school, whose page has the same link. The “25 Maj” school’s e-mail on the same page is info@25maj.edu.mk." } },
      { id: 26, kind: "gap", source: brw, href: U.schools, what: {
        mk: "На сите 13 страници на училиштата и градинките на сајтот на општината има редови „Годишна програма достапна на следниот линк:“, „Годишен извештај достапен на следниот линк:“ и „Годишен извештај за работата и завршна сметка достапни на:“, но по нив нема линк. Нема ниту една датотека за овие три видови документи.",
        en: "On all 13 pages of the schools and kindergartens on the municipality’s site there are lines “Annual programme available at the following link:”, “Annual report available at the following link:” and “Annual report and final account available at:”, but no link follows them. There is not one file for these three kinds of document." } },
      { id: 27, kind: "gap", source: brw, href: U.schools, what: {
        mk: "Осум од 11-те страници на основните училишта на сајтот на општината нудат извештај од самоевалуација, а на три („Вера Јоциќ“, „Дане Крапчев“, „25 Мај“) пишува „Самоевалуација достапна на:“ без линк.",
        en: "Eight of the 11 primary-school pages on the municipality’s site offer a self-evaluation report; on three (“Vera Jocic”, “Dane Krapcev”, “25 Maj”) the line “Self-evaluation available at:” has no link." } },
    ] },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 30
        { id: 30, kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://gazibaba.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: подменијата под горната лента не се отвораат со Enter, празно место или стрелка надолу. Страничното мени „Мени“ се отвора со Enter и до него се стигнува по околу 16 притискања на Tab, преку покриените делови од страницата, но на неговите линкови не се гледа која е избрана. Пребарувањето, отворањето документ и формуларот за контакт успеаја (ништо не е испратено). Известување за колачиња не се појави.",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: the submenus under the top bar do not open with Enter, space or the down arrow. The side menu “Мени” opens with Enter and is reached after about 16 presses of Tab, through the covered parts of the page, but nothing shows which of its links is chosen. Search, opening a document and the contact form worked (nothing was sent). No cookie notice appeared." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 56
        { id: 56, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/javna-anketa-i-javna-prezentacija-na-nacrt-detalen-urbanistichki-plan-za-gradska-chetvrt-cs-10-blok-03-opstina-gazi-baba-skopje/", what: {
          mk: "Јавната презентација на нацрт-планот за ЦС 10, блок 03 е објавена на 15.12.2026, еден месец однапред, но е закажана за петок, 15.1.2027, во 10 часот. Јавната анкета трае од 31.12.2026 до 1.2.2027.",
          en: "The public presentation of the draft plan for CS 10, block 03 was announced on 15 December 2026, a month ahead, but it is set for Friday, 15 January 2027, at 10:00. The public survey runs from 31 December 2026 to 1 February 2027." } },
        // 57
        { id: 57, station: "izvestaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/zastiteno-vnatresno-prijavuvanje/", what: {
          mk: "Страницата „Заштитено внатрешно пријавување“, до која води „Пријави неправилности“, наведува само лице во општината. Тело надвор од општината не е наведено како место за пријавување. Проверено на 22.12.2026.",
          en: "The “Protected internal reporting” page, which “Report irregularities” leads to, names only a person at the municipality. No body outside the municipality is given as a place to report to. Checked on 22 December 2026." } },
        // 58
        { id: 58, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 28.12.2026", en: "checked on the schools’ websites, 28 Dec 2026" }, href: "https://ounjegos.edu.mk/", what: {
          mk: "На сајтовите на „Његош“, „Крсте Мисирков“, „Глигор Прличев“ и „25 Мај“ не најдовме контакт за заштитено пријавување. Кај последните три списокот на информации од јавен карактер го најавува, но линкот води до страница на која е наведено само лицето за информации од јавен карактер. На шест други училишта во Гази Баба контактот го има. „Вера Јоциќ“ не дозволува читање со програма. Проверено на 28.12.2026.",
          en: "On the sites of Njegoš, Krste Misirkov, Gligor Prlicev and 25 Maj no contact for protected reporting was found. On the last three, the list of public information announces one, but the link leads to a page that names only the officer for public information. Six other schools in Gazi Baba have one. Vera Jocikj does not allow reading by a program. Checked on 28 December 2026." } },
        // 59
        { id: 59, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/prashane-do-gradonachalnik/", what: {
          mk: "На „Прашање до градоначалникот“ може да се испрати прашање, но објавени прашања и одговори не најдовме. Проверено на 22.12.2026.",
          en: "A question can be sent on “Question to the mayor”, but no published questions and answers were found. Checked on 22 December 2026." } },
        // 60
        { id: 60, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/obrasci-e-gragjanin/", what: {
          mk: "Страницата „Обрасци / Е-граѓанин“ нуди дел од барањата како датотеки за преземање. Кои мора да се донесат лично не е проверено.",
          en: "The “Forms / E-citizen” page offers some of the requests as files to download. Which of them must be brought in person was not checked." } },
        // 61
        { id: 61, station: "popravi", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/prijavi-problem", what: {
          mk: "Проблем се пријавува преку формулар на „Пријави проблем“, со ветен одговор за 24 часа. Пријавените проблеми и нивниот исход не се прикажуваат. Проверено на 22.12.2026.",
          en: "A problem is reported through a form on “Report a problem”, with an answer promised within 24 hours. Reported problems and their outcome are not shown. Checked on 22 December 2026." } },
        // 62
        { id: 62, station: "izvestaj", kind: "gap", source: { mk: "проверено во прелистувач, по скрипта, 22.12.2026", en: "checked in a browser, by a script, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/", what: {
          mk: "На насловната страница не го најдовме бројот 112 за итни случаи, ни во текстот ни на сликите. Проверено во прелистувач на 22.12.2026.",
          en: "The emergency number 112 was not found on the home page, in the text or in the pictures. Checked in a browser on 22 December 2026." } },
        // 63
        { id: 63, station: "sovet", kind: "mistake", source: { mk: "прочитана датотека, 22.12.2026", en: "the file was read, 22 Dec 2026" }, href: "https://gazibaba.gov.mk/wp-content/uploads/2026/11/sovetnici_2025_3.pdf", what: {
          mk: "Во списокот на советници (ноември 2026) секој од 27-те советници има адреса за е-пошта на општината. Една завршува на „gazibaba.gov.mkk“, со едно „k“ повеќе, па порака до неа нема да стигне. Прочитано на 22.12.2026.",
          en: "In the list of councillors (November 2026) each of the 27 has an e-mail address at the municipality. One ends in “gazibaba.gov.mkk”, with one “k” too many, so a message to it will not arrive. Read on 22 December 2026." } },
      ],
    },
  ],
  walk: [], leftOut: [], ideas: [],
}
