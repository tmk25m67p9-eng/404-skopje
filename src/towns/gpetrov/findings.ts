/**
 * What was found on the website of the Municipality of Gjorče Petrov, in Macedonian and English. Drafted by an unattended run on 18 Dec 2026; not approved.
 * Sources: pages of opstinagpetrov.gov.mk and the addresses it links to, read on 18 Dec 2026; 25 public documents downloaded from it that day under the
 * runbook's standing permission (counted by page, nothing kept); the automatic checks of that day (kit/audits/gpetrov*.json); the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, severity.ts and cards.json use it.
 * No private individuals' names, even where the sources publish them.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const S = 'https://opstinagpetrov.gov.mk'
export const U = {
  home: `${S}/`,
  foi: `${S}/${encodeURI('информации-од-јавен-карактер')}/`,
  foiList: `${S}/${encodeURI('информации-од-јавен-карактер')}/${encodeURI('листа-на-информации-од-јавен-карактер')}/`,
  foiReports: `${S}/${encodeURI('информации-од-јавен-карактер')}/${encodeURI('годишени-извештаи-информации-од-јав')}/`,
  plans: `${S}/javni-nabavki/godishni-planovi-za-javni-nabavki/`,
  planned: `${S}/javni-nabavki/planirani-nabavki/`,
  concluded: `${S}/javni-nabavki/sklucheni-dogovori/`,
  realized: `${S}/javni-nabavki/realizirani-dogovori/`,
  calls: `${S}/javni-nabavki/oglasi/`,
  quarterly: `${S}/finansii/kvartalni-izveshtai/`,
  revisions: `${S}/finansii/${encodeURI('измена-и-дополна-на-буџетот')}/`,
  budgetPage: `${S}/finansii/budhet/`,
  budgetPdf: `${S}/wp-content/uploads/budzeti_godini/budzet_2026.pdf`,
  gazettes: `${S}/sovet-2/sluzhben-glasnik/`,
  whistle: `${S}/${encodeURI('заштита-на-укажувачи')}/`,
  antiCorruption: `${S}/${encodeURI('годишен-план-за-спречување-на-корупци')}/`,
  integrity: `${S}/${encodeURI('политика-за-интегритет')}/`,
  contact: `${S}/contact/`,
  kindergarten: `${S}/javni-dejnosti/obrazovanie/joudg-rositsa/`,
  schools: `${S}/javni-dejnosti/obrazovanie/osnovni-uchilishta/`,
  eServices: `${S}/${encodeURI('е-услуги')}/`,
  notices: `${S}/${encodeURI('огласна-табла')}/`,
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  iso: 'http://opstinagpetrov.gov.mk/wp-content/uploads/sertifikat_iso/serifikat_iso.pdf',
}

const brw = { mk: 'проверено во прелистувач, 18.12.2026', en: 'checked in a browser, 18 Dec 2026' }
const pdf = { mk: 'документите преземени и броени по страница, 18.12.2026', en: 'documents downloaded and counted by page, 18 Dec 2026' }
const auto = { mk: 'автоматско читање (axe-core, заглавија), 18.12.2026', en: 'automatic reading (axe-core, headers), 18 Dec 2026' }
const link = { mk: 'проверка на линкови и адреси, 18.12.2026', en: 'link and address check, 18 Dec 2026' }
const api = { mk: 'јавниот API на сајтот и преглед на страниците, 18.12.2026', en: 'the site’s public API and a check of its pages, 18 Dec 2026' }

export const FINDINGS: Findings = {
  areas: AREAS,
  coverage: { A: 'tested', B: 'tested', C: 'partial', D: 'partial', E: 'partial', F: 'partial', G: 'partial', H: 'tested', I: 'tested', J: 'partial', K: 'tested', L: 'not-yet', M: 'partial', N: 'partial' },
  scope: {
    mk: 'Сајтот на Општина Ѓорче Петров, адресите до кои води, сајтовите на основните училишта и на градинката само колку што се линкувани од неа, документи преземени од општината и националниот портал за јавни набавки. Секој наод има извор и датум. Проверено на 18 декември 2026.',
    en: 'The website of the Municipality of Gjorče Petrov, the addresses it links to, the school and kindergarten websites only as far as it links to them, documents downloaded from the municipality and the national procurement portal. Every finding has a source and a date. Checked on 18 December 2026.',
  },
  key: [],
  keyPhysical: [],
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        { id: 1, station: 'prashaj', kind: 'gap', source: pdf, href: U.foiList, what: {
          mk: 'Листата на информации од јавен карактер е датотека од три страници без текст што може да се пребара, а носи година 2024 во името и на страницата е ставена на 10.9.2024. Датумот на печатот е 3.11.2023, прочитан од сликата на 23.12.2026. Во библиотеката на датотеки на сајтот не најдовме понова листа. Законот за слободен пристап до информации од јавен карактер, чл. 9, бара листата да се одржува ажурна.',
          en: 'The list of public information is a three-page file with no text that can be searched. It carries 2024 in its name and was put on the page on 10 Sep 2024. The date on its stamp is 3 November 2023, read from the image on 23 December 2026. No newer list was found in the site’s file library. The Law on Free Access to Public Information, Art. 9, asks for the list to be kept up to date.' } },
        { id: 2, station: 'prashaj', kind: 'gap', source: pdf, href: U.foiReports, what: {
          mk: 'Годишниот извештај за барањата за информации за 2025 е една страница без текст што може да се пребара. Датотеката е ставена на сајтот на 3.2.2026. Извештаите за 2023 и 2024 се на истата страница.',
          en: 'The 2025 annual report on requests for information is one page with no text that can be searched. The file was put on the site on 3 Feb 2026. The reports for 2023 and 2024 are on the same page.' } },
        { id: 3, station: 'budzet', kind: 'gap', source: pdf, href: U.plans, what: {
          mk: 'Од 25 документи што ги отворивме, пет се скенирани без текст што може да се пребара или со погрешни букви: годишниот план за јавни набавки за 2026 (18 страници), листата на информации (3), извештајот за барањата за 2025 (1), политиката за интегритет (6) и планот за спречување корупција (текстот во него е со погрешни букви). Другите 20 имаат текст на сите страници, но во дел од нив табелите се со латинични кодови (наодите 27 до 30).',
          en: 'Of the 25 documents we opened, five are scans with no text that can be searched, or with the wrong letters: the 2026 annual procurement plan (18 pages), the list of information (3), the 2025 report on requests (1), the integrity policy (6) and the corruption-prevention plan (its text is in the wrong letters). The other 20 have text on every page, but in some of them the tables are stored as Latin codes (findings 27 to 30).' } },
        { id: 4, station: 'budzet', kind: 'gap', source: brw, href: U.concluded, what: {
          mk: 'Страниците „Планирани набавки“, „Склучени договори“ и „Реализирани договори“ не листаат ништо на самиот сајт: во нив стои рамка со списокот од националниот портал e-nabavki.gov.mk. Годишниот план за 2026 е на страница „Годишни планови“ како скениран PDF.',
          en: 'The pages “Planned procurement”, “Concluded contracts” and “Realised contracts” list nothing on the site itself: each holds a frame showing the list from the national portal e-nabavki.gov.mk. The 2026 annual plan is on the “Annual plans” page as a scanned PDF.' } },
        { id: 5, station: 'budzet', kind: 'record', source: { mk: 'e-nabavki.gov.mk, 18.12.2026', en: 'e-nabavki.gov.mk, 18 Dec 2026' }, href: U.portal, what: {
          mk: 'Порталот за јавни набавки покажува 244 договори на општината од 2023 до 3.12.2026, вкупно околу 1.259 милиони денари како што ги покажува порталот.',
          en: 'The procurement portal shows 244 contracts of the municipality from 2023 to 3 Dec 2026, about 1,259 million denars in total as the portal shows them.' } },
        { id: 6, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Страницата „Квартални извештаи“ ги има извештаите до четвртиот квартал на 2025. Нема извештај за ниту еден квартал од 2026 на неа. Извештаите за вториот и третиот квартал од 2026 се во Службен гласник 13/2026 (стр. 35 и 138); извештај за првиот квартал не најдовме.',
          en: 'The “Quarterly reports” page has the reports up to the fourth quarter of 2025. It has none for any quarter of 2026. The reports for the second and third quarters of 2026 are in Official Gazette 13/2026 (pp. 35 and 138); we found no report for the first quarter.' } },
        { id: 7, station: 'budzet', kind: 'gap', source: api, href: U.revisions, what: {
          mk: 'Страницата „Измена и дополна на буџетот“ ги има изменетите буџети за 2021 до 2024 и запира таму: најновата датотека е од октомври 2024. Првиот ребаланс на буџетот за 2026 е во Службен гласник 10/2026, а вториот во бр. 13/2026, но ниту едниот не е на страницата за измени.',
          en: 'The “Budget revisions” page has the revised budgets for 2021 to 2024 and stops there: its newest file is from October 2024. The first rebalance of the 2026 budget is in Official Gazette 10/2026 and the second in no. 13/2026, but neither is on the revisions page.' } },
        { id: 27, station: 'budzet', kind: 'gap', source: pdf, href: U.budgetPdf, what: {
          mk: 'Од 50-те страници на буџетот за 2026, 44 се запишани со латинични кодови, на пример „BILANS NA PRIHODI“ и „OP[TINSKA ADMINISTRACIJA“, без ниту една кирилична буква во запишаниот текст. На екранот страницата покажува кирилица, но пребарувањето и читачите на екран добиваат латинични кодови од стар фонт. Пребарување на македонски за „приходи“ или „образование“ ги наоѓа само 6-те страници со кирилица. Вториот ребаланс (Службен гласник 13/2026) има табели со латинични кодови на 232 од 301 страница; тие страници се броени и во наодот за гласниците.',
          en: 'Of the 50 pages of the 2026 budget, 44 are stored as Latin codes, for example “BILANS NA PRIHODI” and “OP[TINSKA ADMINISTRACIJA”, without one Cyrillic letter in the stored text. On screen the page shows Cyrillic, but search and screen readers get Latin codes from an old font. A search in Macedonian for “revenue” or “education” finds only the 6 pages with Cyrillic. The second rebalance (Official Gazette 13/2026) has tables stored as Latin codes on 232 of its 301 pages; those pages are also counted in the finding on the gazettes.' } },
        { id: 28, station: 'budzet', kind: 'gap', source: pdf, href: `${S}/finansii/zavrshna-smetka/`, what: {
          mk: 'Завршната сметка за 2025 (93 страници, ставена на сајтот на 3.7.2026) има 84 страници запишани со латинични кодови, а само 8 имаат кирилица. Наслови како „Realizacija na rashodi“ не се наоѓаат со пребарување на македонски. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The 2025 final account (93 pages, put on the site on 3 Jul 2026) has 84 pages stored as Latin codes, and only 8 have Cyrillic. Headings such as “Realizacija na rashodi” are not found by a search in Macedonian. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        { id: 29, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Четирите квартални извештаи за 2025 имаат вкупно 374 страници, а на 345 од нив има само латинични кодови, на пример „Realizacija na rashodi na buxetskata smetka“. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The four quarterly reports for 2025 have 374 pages in all, and 345 of them have only Latin codes, for example “Realizacija na rashodi na buxetskata smetka”. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        { id: 30, station: 'sovet', kind: 'gap', source: pdf, href: U.gazettes, what: {
          mk: 'Од 12-те службени гласници за 2026 (1.161 страница), седум се на кирилица на секоја страница (бр. 1, 4, 7, 8, 9, 11 и 12). Во другите пет (бр. 2, 3, 5, 10 и 13) вкупно 565 страници имаат само латинични кодови, на пример табели за буџетот и за ребалансот. Во бр. 13 од 13.11.2026 тоа се 232 од 301 страница. Бр. 2 има уште 180 страници без текст (скенирани). На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'Of the 12 official gazettes of 2026 (1,161 pages), seven are in Cyrillic on every page (nos. 1, 4, 7, 8, 9, 11 and 12). In the other five (nos. 2, 3, 5, 10 and 13) 565 pages in all have only Latin codes, for example the tables for the budget and the rebalance. In no. 13 of 13 Nov 2026 that is 232 of 301 pages. No. 2 has a further 180 pages with no text (a scan). On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
      ],
    },
    {
      id: 'decisions', title: { mk: 'Одлуки и одговорност', en: 'Decisions and accountability' }, items: [
        { id: 8, station: 'sovet', kind: 'gap', source: brw, href: U.gazettes, what: {
          mk: 'Страницата „Службен гласник“ ги нуди броевите 1 до 5 и 7 до 13 од 2026. Број 6 го нема на страницата ниту во библиотеката на сајтот, а адресата што би му одговарала по истиот образец не постои. Меѓу петтиот (објавен 28.5.2026) и седмиот (19.6.2026) има празнина. Во списокот за 2025 бројот 12 е напишан како „12/2015“.',
          en: 'The “Official Gazette” page offers numbers 1 to 5 and 7 to 13 of 2026. Number 6 is not on the page or in the site’s file library, and the address that would match the others does not exist. There is a gap between the fifth (put on the site on 28 May 2026) and the seventh (19 Jun 2026). In the 2025 list, number 12 is written “12/2015”.' } },
        { id: 9, station: 'sovet', kind: 'gap', source: brw, href: U.whistle, what: {
          mk: 'Страницата „Заштита на укажувачи“ го наведува само овластеното лице во самата општина, со телефон и е-пошта, и пет документа (решение, закон, два правилника и упатство). На самата страница не е наведен орган надвор од општината; законот поставен на неа ги именува надворешните органи.',
          en: 'The “Protection of whistleblowers” page names only the authorised person inside the municipality, with telephone and email, and five documents (a decision, the law, two rulebooks and a guide). The page itself names no body outside the municipality; the law linked on it names the outside bodies.' } },
        { id: 10, station: 'sovet', kind: 'gap', source: pdf, href: U.antiCorruption, what: {
          mk: 'Единствениот план за спречување корупција на страницата е скениран документ направен во август 2021 и се однесува на 2021. Политиката за интегритет е скенирана, на шест страници, без текст што може да се пребара.',
          en: 'The only corruption-prevention plan on the page is a scanned document made in August 2021, and it covers 2021. The integrity policy is a six-page scan with no text that can be searched.' } },
      ],
    },
    {
      id: 'websites', title: { mk: 'Сајтот: пристапност, јазик, безбедност', en: 'The website: access, language, safety' }, items: [
        { id: 11, station: 'izvestaj', kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'На насловната, автоматската проверка најде седум прекршени правила за пристапност, од кои три се сериозни: слаб контраст на 22 места, 29 линкови без име и рамка без наслов. На останатите четири тестирани страници се прекршени по четири правила, меѓу нив слаб контраст и линкови без име.',
          en: 'On the home page the automatic check found seven broken accessibility rules, three of them serious: weak contrast in 22 places, 29 links with no name and a frame with no title. On the other four pages tested, four rules each are broken, among them weak contrast and links with no name.' } },
        { id: 12, station: 'izvestaj', kind: 'mistake', source: { mk: 'јавниот API на сајтот и преглед на страниците, 28.12.2026', en: 'the site’s public API and a check of its pages, 28 Dec 2026' }, href: U.home, what: {
          mk: 'Од 45 слики на насловната, 40 немаат опис (alt текст), а од 15-те слики што се и линкови, 13 немаат опис: десет плочки и трите слики кај вестите. Во библиотеката на сајтот ниту една од 4.585 прочитани слики нема опис. За секоја од тие 13 има и текстуален линк до истата страница, но читачот на екран наидува и на линк без име.',
          en: 'Of the 45 pictures on the home page, 40 have no description (alt text), and of the 15 pictures that are also links, 13 have none: ten tiles and the three news pictures. In the site’s library none of the 4,585 pictures read has a description. Each of those 13 also has a text link to the same page, but a screen reader also meets a link with no name.' } },
        { id: 13, station: 'izvestaj', kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'Сајтот е на македонски, а се означува како англиски (lang="en-US"). Читачите на екран го читаат со англиски глас. Истото се гледа на сите пет тестирани страници.',
          en: 'The site is in Macedonian but marked as English (lang="en-US"). Screen readers read it with an English voice. The same shows on all five pages tested.' } },
        { id: 14, station: 'izvestaj', kind: 'record', source: { mk: 'проверка на страницата, 18.12.2026', en: 'a check of the page, 18 Dec 2026' }, href: U.home, what: {
          mk: 'Сајтот има изјава за пристапност, но таа е само на англиски и се отвора во прозорче на алатката „Accessibility modes“, не на своја страница. Вели дека сајтот „се стреми“ кон упатствата WCAG 2.1 ниво AA и дава адреса за пријавување пречки (kontakt@opstinagpetrov.gov.mk). Не наведува резултат од проверка; автоматската проверка најде седум прекршени правила на насловната.',
          en: 'The site has an accessibility statement, but it is only in English and opens in a pop-up of the “Accessibility modes” tool, not on a page of its own. It says the site “aims” at the WCAG 2.1 guidelines, level AA, and gives an address for reporting barriers (kontakt@opstinagpetrov.gov.mk). It gives no test result; the automatic check found seven broken rules on the home page.' } },
        { id: 15, station: 'izvestaj', kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'Насловната пренесува околу 5,0 MB (88 барања, четири слики над прагот), а прагот е 3 MB. На бавна врска на телефон тоа значи долго чекање.',
          en: 'The home page transfers about 5.0 MB (88 requests, four images above the limit), and the limit is 3 MB. On a slow phone connection that means a long wait.' } },
        { id: 16, station: 'izvestaj', kind: 'mistake', source: { mk: 'автоматско читање (axe-core, заглавија), 28.12.2026', en: 'automatic reading (axe-core, headers), 28 Dec 2026' }, href: U.home, what: {
          mk: 'Во страниците и во 600-те најнови објави има 22 различни зборови што мешаат латински и кирилични букви (на пример латинско „o“ во „општина“), па пребарувањето не ги наоѓа.',
          en: 'The pages and the newest 600 posts have 22 different words that mix Latin and Cyrillic letters (for example a Latin “o” in “општина”), so search does not find them.' } },
        { id: 17, station: 'izvestaj', kind: 'mistake', source: brw, href: U.home, what: {
          mk: 'Делови од сајтот остануваат на англиски: „Home“ во патеката на секоја страница, „By“ и „Share“ кај веста, „Download“ кај документите, а алатката за пристапност е на англиски („Accessibility modes“, „Epilepsy Safe Mode“).',
          en: 'Parts of the site stay in English: “Home” in every page’s breadcrumb, “By” and “Share” on news posts, “Download” on documents, and the accessibility tool is in English (“Accessibility modes”, “Epilepsy Safe Mode”).' } },
        { id: 18, station: 'izvestaj', kind: 'gap', source: brw, href: U.home, what: {
          mk: 'Сајтот нема избор на јазик и нема страница на англиски. Адресата /en/ води до непревезена страница на македонски за друга тема.',
          en: 'The site has no choice of language and no page in English. The address /en/ leads to an untranslated Macedonian page on another subject.' } },
        { id: 19, station: 'izvestaj', kind: 'mistake', source: link, href: U.foi, what: {
          mk: 'Линкот до Агенцијата за слободен пристап до информации на страницата „Информации од јавен карактер“ е напишан „httpss://aspi.mk/“, па не може да се отвори. На страниците на училиштата и градинката три од седумте адреси на сајтовите не се отвораат од овде (ooustrasopindzur.mk, адресата со .мкд на едно училиште и dpgb.edu.mk), а на три страници адресата е напишана „httpss://“. Адресите не се наоѓаат во DNS од овој компјутер и по повторен обид.',
          en: 'The link to the Agency for Free Access to Information on the “Information of a public character” page is written “httpss://aspi.mk/”, so it cannot open. On the school and kindergarten pages three of the seven website addresses do not open from here (ooustrasopindzur.mk, one school’s address ending in .мкд, and dpgb.edu.mk), and on three pages the address is written “httpss://”. The addresses are not found in DNS from this computer, also on a second try.' } },
        { id: 20, station: 'izvestaj', kind: 'mistake', source: brw, href: U.calls, what: {
          mk: 'Тринаесет јавни страници немаат ништо: ниту текст, ниту линк, ниту слика, ниту рамка. Меѓу нив се „Огласи“, „Огласна табла“, „Е-набавки“, „Патролна социјална служба“, „Образование: основни училишта“, „Претседател на Совет“ и „Урбанизам“.',
          en: 'Thirteen public pages hold nothing: no text, link, picture or frame. Among them are “Calls”, “Notice board”, “E-procurement”, “Patrol social service”, “Education: primary schools”, “Council president” and “Urban planning”.' } },
        { id: 21, station: 'izvestaj', kind: 'mistake', source: link, href: U.iso, what: {
          mk: 'Линкот до сертификатот ISO, што стои на дното на секоја страница, е со http:// и датотеката се отвора без заштитена врска (одговор 200, без пренасочување кон https).',
          en: 'The link to the ISO certificate at the bottom of every page uses http://, and the file opens over an unprotected connection (answer 200, no redirect to https).' } },
        { id: 22, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'Сајтот не праќа ниту Strict-Transport-Security ниту Content-Security-Policy.',
          en: 'The site sends neither Strict-Transport-Security nor a Content-Security-Policy.' } },
        { id: 23, station: 'izvestaj', kind: 'mistake', source: auto, href: U.home, what: {
          mk: 'Насловната вчитува фонтови од Google (fonts.googleapis.com и fonts.gstatic.com) пред посетителот да се согласи, а известување за колачиња нема. Не најдовме колачиња поставени при првото отворање.',
          en: 'The home page loads fonts from Google (fonts.googleapis.com and fonts.gstatic.com) before the visitor agrees, and there is no cookie notice. We found no cookies set on the first visit.' } },
        { id: 24, station: 'prashaj', kind: 'mistake', source: brw, href: U.kindergarten, what: {
          mk: 'Контактот на детската градинка на страницата на општината е е-пошта од бесплатен приватен сервис (yahoo.com), а не службена адреса.',
          en: 'The kindergarten’s contact on the municipality’s page is an email on a free private service (yahoo.com), not an official address.' } },
        { id: 25, station: 'izvestaj', kind: 'gap', source: brw, href: U.home, what: {
          mk: 'На насловната нема број 112 ниту дел за предупредувања. Страницата „Контакт“ има други броеви (избирачка комисија, дефект на улично осветлување), но не и 112.',
          en: 'The home page shows no 112 number and has no section for warnings. The “Contact” page lists other numbers (election commission, street-light faults) but not 112.' } },
        { id: 26, station: 'popravi', kind: 'gap', source: brw, href: U.contact, what: {
          mk: 'Копчето „Пријави проблем“ на насловната води до општиот формулар за контакт (име, е-пошта, телефон, порака). Може да се користи без сметка, но пријавите и што е сторено со нив не се гледаат на сајтот. Формуларот не е пробан со испраќање.',
          en: 'The “Report a problem” button on the home page leads to the general contact form (name, email, telephone, message). It can be used without an account, but the reports and what was done about them are not shown on the site. The form was not tried by sending.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 31
        { id: 31, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://opstinagpetrov.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: на имињата не се гледа кое е избрано; копчето Tab потоа поминува низ линковите од подменито, а тоа не се прикажува на екранот. На копчето „Испрати“ во формуларот за контакт не се гледа дека е избрано (ништо не е испратено). Пребарувањето и отворањето документ успеаја. Известување за колачиња не се појави.",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: nothing shows which name is chosen; Tab then goes through the links of the submenu while the submenu is not shown on screen. The send button of the contact form shows no focus (nothing was sent). Search and opening a document worked. No cookie notice appeared." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 39
        { id: 39, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://opstinagpetrov.gov.mk/finansii/budhet/", what: {
          mk: "Посебна страница со отворени податоци не најдовме. На страницата „Буџет“ има три CSV-датотеки: приходи и расходи за 2021 и расходи за 2022. Општината е меѓу организациите на националниот портал data.gov.mk, но таму нема ниту една збирка податоци. Проверено на 28.12.2026.",
          en: "No separate open-data page was found. The “Budget” page has three CSV files: revenue and spending for 2021 and spending for 2022. The municipality is among the organisations on the national portal data.gov.mk, but has no dataset there. Checked on 28 December 2026." } },
        // 40
        { id: 40, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinagpetrov.gov.mk/sovet-2/pokana-i-dneven-red-za-sednitsa-sovet/", what: {
          mk: "Записници од седниците на Советот не најдовме. Страницата за седниците нуди само решенија за свикување. Проверено на 22.12.2026.",
          en: "No minutes of the Council’s sessions were found. The sessions page offers only the decisions that call a session. Checked on 22 December 2026." } },
        // 41
        { id: 41, station: "sovet", kind: "gap", source: { mk: "проверено на сајтот, 28.12.2026", en: "checked on the site, 28 Dec 2026" }, href: "https://opstinagpetrov.gov.mk/sovet-2/", what: {
          mk: "Службените е-адреси на 23-те советници се на насловната. Страницата за Советот ги наведува советниците само по име, а страницата „Контакти на вработени“ е празна, па кој ги бара таму не ги наоѓа. Проверено на 28.12.2026.",
          en: "The official e-mail addresses of the 23 councillors are on the home page. The Council page lists the councillors by name only, and the page “Контакти на вработени” (staff contacts) is empty, so someone looking there will not find them. Checked on 28 December 2026." } },
        // 42
        { id: 42, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 22.12.2026", en: "checked on the schools’ websites, 22 Dec 2026" }, href: "https://oumirceacev.edu.mk/", what: {
          mk: "На сајтовите на „Мирче Ацев“ и „Јоаким Крчоски“ не најдовме контакт за заштитено пријавување. Другите училишта во Ѓорче Петров не се проверени за ова. Проверено на 22.12.2026.",
          en: "On the sites of Mirče Acev and Joakim Krčoski no contact for protected reporting was found. The other schools in Gjorče Petrov were not checked for this. Checked on 22 December 2026." } },
      ],
    },
  ],
  walk: [],
  leftOut: [],
  ideas: [],
}
