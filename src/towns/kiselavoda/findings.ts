/**
 * What was found on the website of the Municipality of Kisela Voda, in Macedonian and English.
 * First reading, 20 Dec 2026. The address read is opstinakiselavoda.gov.mk; the older address kiselavoda.gov.mk is read only where a finding says so.
 * Sources: the pages of opstinakiselavoda.gov.mk read on 20 Dec 2026 (page requests only, robots.txt obeyed, one request at a time, at least a second apart);
 * the site's public interface for lists of posts (WordPress); header requests (no file downloaded) for the dates and sizes of files; the national procurement portal (contracts.json);
 * the automatic reading in kit/audits/kiselavoda.json. A finding's number is its place in this file; register.ts, cards.json and the other files use it. A number is never reused.
 * No private individuals' names, even where the sources publish them. Nothing here says why anything was published.
 * NOT approved by a person: written by a session on 20 Dec 2026 from the pages above.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const S = 'https://opstinakiselavoda.gov.mk'
export const U = {
  home: `${S}/`,
  gazette: `${S}/%d0%b0%d0%ba%d1%82%d1%83%d0%b5%d0%bb%d0%bd%d0%b8-%d1%81%d0%bb%d1%83%d0%b6%d0%b1%d0%b5%d0%bd%d0%b8-%d0%b3%d0%bb%d0%b0%d1%81%d0%bd%d0%b8%d1%86%d0%b8/`,
  gazette10: `${S}/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-10-2026.pdf`,
  gazette1: `${S}/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-1-2026.pdf`,
  budgets: `${S}/%d0%b1%d1%83%d1%9f%d0%b5%d1%82%d0%b8/`,
  final: `${S}/%d0%b7%d0%b0%d0%b2%d1%80%d1%88%d0%bd%d0%b8-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/`,
  quarterly: `${S}/%d0%ba%d0%b2%d0%b0%d1%80%d1%82%d0%b0%d0%bb%d0%bd%d0%b8-%d0%b8%d0%b7%d0%b2%d0%b5%d1%88%d1%82%d0%b0%d1%98%d0%b8/`,
  programmes: `${S}/budzetski-programi/`,
  citizens: `${S}/gragjanski-budzet/`,
  citizensPdf: `${S}/wp-content/uploads/2024/05/Budzetgr.pdf`,
  agendas: `${S}/dnevni-redovi/`,
  decisions: `${S}/usvoeni-odluki/`,
  decisionsPdf: `${S}/wp-content/uploads/2024/05/%D0%94%D0%BE%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D0%B8-%D0%B0%D0%BA%D1%82%D0%B8-%D0%B2%D0%BE-2024.pdf`,
  rules: `${S}/%d0%b4%d0%b5%d0%bb%d0%be%d0%b2%d0%bd%d0%b8%d0%ba-%d0%bd%d0%b0-%d1%81%d0%be%d0%b2%d0%b5%d1%82%d0%be%d1%82/`,
  statute: `${S}/%d1%81%d1%82%d0%b0%d1%82%d1%83%d1%82/`,
  procurement: `${S}/javni-nabavki/`,
  foi: `${S}/%d0%bb%d0%b8%d1%86%d0%b0-%d0%bd%d0%b0-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/`,
  contact: `${S}/%d0%ba%d0%be%d0%bd%d1%82%d0%b0%d0%ba%d1%82%d0%b8/`,
  report: `${S}/prijavete-problem/`,
  forms: `${S}/%d1%84%d0%be%d1%80%d0%bc%d1%83%d0%bb%d0%b0%d1%80%d0%b8-%d0%b8-%d0%b6%d0%b8%d1%80%d0%be-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/`,
  schools: `${S}/osnovni-ucilista/`,
  enterprises: `${S}/%d1%98%d0%b0%d0%b2%d0%bd%d0%b8-%d0%bf%d1%80%d0%b5%d1%82%d0%bf%d1%80%d0%b8%d1%98%d0%b0%d1%82%d0%b8%d1%98%d0%b0/`,
  sessionPosts: `${S}/wp-json/wp/v2/posts?search=%D1%81%D0%B5%D0%B4%D0%BD%D0%B8%D1%86%D0%B0&per_page=20&_fields=date,title,link`,
  search: `${S}/?s=%D0%BF%D1%80%D0%B8%D1%81%D1%82%D0%B0%D0%BF%D0%BD%D0%BE%D1%81%D1%82`,
  oldSite: 'https://www.kiselavoda.gov.mk/',
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
}

const code = { mk: 'изворниот код на насловната, проверен на 20.12.2026', en: 'the home page’s source code, checked on 20 Dec 2026' }
const page = { mk: 'проверено на страницата, 20.12.2026', en: 'checked on the page, 20 Dec 2026' }
const headers = { mk: 'барања за заглавие на датотеките (без преземање), 20.12.2026', en: 'header requests for the files (no download), 20 Dec 2026' }
const cert = { mk: 'проба на безбедната врска, 20.12.2026', en: 'a test of the secure connection, 20 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 20.12.2026', en: 'e-nabavki.gov.mk, 20 Dec 2026' }
const answers = { mk: 'одговорите на сајтот на барањата, 20.12.2026', en: 'the site’s answers to the requests, 20 Dec 2026' }
const browser = { mk: 'проверено во прелистувач, по скрипта, 22.12.2026', en: 'checked in a browser, by a script, 22 Dec 2026' }
const search = { mk: 'пребарување на сајтот, 20.12.2026', en: 'a search of the site, 20 Dec 2026' }

export const FINDINGS: Findings = {
  scope: {
    mk: 'Сајтот на Општина Кисела Вода (opstinakiselavoda.gov.mk), проверен на 20 декември 2026. Датотеките не се преземени; за нив се читани само датумот и големината од заглавието. Секој наод има извор. Училиштата и градинките се читани само преку насловната страница на секое.',
    en: 'The website of the Municipality of Kisela Voda (opstinakiselavoda.gov.mk), checked on 20 December 2026. No file was downloaded; for files only the date and size in the header were read. Every finding has a source. The schools and kindergartens were read only through each one’s home page.',
  },
  key: [], keyPhysical: [],
  areas: AREAS,
  groups: [
    {
      id: 'website', title: { mk: 'Веб-страницата', en: 'The website' }, items: [
        // 1
        { id: 1, station: 'izvestaj', kind: 'mistake', source: code, href: U.home, what: {
          mk: 'Во изворниот код на насловната, на самиот крај, има блок означен „display: none“, па посетителот не го гледа. Тој содржи 29 линкови до 19 други сајтови, со текст како „betpark“, „bettilt“, „kolaybet“, „betgaranti“, „betwild“ и „betyap“. Линковите не се на општината и не се во менито.',
          en: 'In the source code of the home page, right at the end, there is a block marked “display: none”, so a visitor does not see it. It holds 29 links to 19 other sites, with link text such as “betpark”, “bettilt”, “kolaybet”, “betgaranti”, “betwild” and “betyap”. The links are not the municipality’s and are not in its menu.' } },
        // 2
        { id: 2, station: 'izvestaj', kind: 'gap', source: cert, href: U.oldSite, what: {
          mk: 'Старата адреса kiselavoda.gov.mk, која сè уште ја користат страниците, не праќа цел синџир на сертификатот: на 20.12.2026 проверката дава „unable to verify the first certificate“ (сертификатот го издава Let’s Encrypt, но недостасува посредниот сертификат). Прелистувачот или телефонот може да предупреди или да одбие. Новата адреса opstinakiselavoda.gov.mk ја поминува проверката. На новата страница има најмалку 23 различни линкови до старата адреса, меѓу нив 16 до датотеки (завршни сметки 2015–2019, формулари), а 29 различни службени е-пошти од страниците за контакт и за службените лица завршуваат на @kiselavoda.gov.mk. Дали е-поштата работи не е проверено.',
          en: 'The older address kiselavoda.gov.mk, which pages on the site still use, does not send the full certificate chain: on 20 Dec 2026 the test gives “unable to verify the first certificate” (the certificate is issued by Let’s Encrypt, but the intermediate certificate is missing). A browser or phone may warn or refuse. The new address opstinakiselavoda.gov.mk passes the test. The new site holds at least 23 different links to the old address, 16 of them to files (final accounts 2015–2019, forms), and 29 different official e-mail addresses on the contact and information-officer pages end in @kiselavoda.gov.mk. Whether the e-mail works was not checked.' } },
        // 3
        { id: 3, station: 'izvestaj', kind: 'gap', source: answers, href: U.home, what: {
          mk: 'Сајтот одговара „503, услугата не е достапна“ на дел од барањата. На 20.12.2026 тоа се случи при читањето на списокот на објави (страница 4) и на библиотеката со датотеки (страница 9), на две од околу 40 страници што ги отворивме една по една. Истото го видоа три претходни обиди на 16, 17 и 18 декември. Во тој случај сајтот не се читаше понатаму.',
          en: 'The site answers “503, service unavailable” to some requests. On 20 Dec 2026 this happened when reading the list of posts (page 4) and the media library (page 9), and on two of about 40 pages opened one at a time. Three earlier tries on 16, 17 and 18 December saw the same. When it happened, the site was not read further.' } },
        // 4
        { id: 4, station: 'izvestaj', kind: 'gap', source: page, href: U.procurement, what: {
          mk: 'Страницата „Јавни набавки“ има четири копчиња („План за јавни набавки“, „Огласи за јавни набавки“, „Склучени договори“, „Реализирани договори“), и сите водат до списоците на општината на националниот портал. На самата страница нема план ниту договор. Договорите на општината од 2023 наваму се на порталот: 189 договори, вкупно 1.507.292.511 денари (e-nabavki.gov.mk, 20.12.2026).',
          en: 'The “Public procurement” page has four buttons (“Public procurement plan”, “Public procurement notices”, “Concluded contracts”, “Implemented contracts”), and all of them lead to the municipality’s lists on the national portal. The page itself holds no plan and no contract. The municipality’s contracts from 2023 on are on the portal: 189 contracts, 1,507,292,511 denars in all (e-nabavki.gov.mk, 20 Dec 2026).' } },
        // 5
        { id: 5, station: 'izvestaj', kind: 'gap', source: search, href: U.search, what: {
          mk: 'На 20.12.2026 го пребаравме сајтот за „пристапност“ и ги прегледавме менито и подножјето. Изјава за пристапност не најдовме: пребарувањето враќа 7 објави за инклузија и лица со попреченост, ниту една не е изјава. На страниците стои алатка за пристапност од надворешен додаток (WAH), што не е изјава. Законот за пристапност бара изјава што ги наведува деловите што не се пристапни, зошто, каква замена има и каде да се пријави пречка; за сајтови што веќе постојат, рокот истекува на 31 декември 2026.',
          en: 'On 20 Dec 2026 we searched the site for “пристапност” (accessibility) and looked through the menu and footer. We found no accessibility statement: the search returns 7 posts about inclusion and people with disabilities, none is a statement. The pages carry an accessibility toolbar from an outside plug-in (WAH), which is not a statement. The accessibility law requires a statement that lists what is not accessible, why, what alternative there is and where to report a barrier; for sites already online, the deadline is 31 December 2026.' } },
        // 16 (added 22 Dec 2026, BAS-09, NOT reviewed; the outside address is left out on purpose)
        { id: 16, station: 'izvestaj', kind: 'mistake', source: { mk: 'изворниот код на шест страници, проверен на 22.12.2026', en: 'the source code of six pages, checked on 22 Dec 2026' }, href: U.home, what: {
          mk: 'Во кодот на насловната и на уште пет страници што ги прочитавме (гласници, буџети, контакти, „Пријавете проблем“ и јавни набавки) има скрипта запишана во прикриен облик, така што адресата што ја повикува не се чита од кодот. Скриптата вчитува друг код од адреса што не е на општината, а кога тоа не успева, пробува пак без престан. Затоа насловната во нашиот прелистувач не заврши со вчитување ни по две минути. Што прави кодот од таа адреса не е проверено. Адресата не ја објавуваме, за никој да не ја отвори.',
          en: 'The code of the home page and of five more pages we read (gazettes, budgets, contacts, “Report a problem” and public procurement) has a script written in a disguised form, so that the address it calls cannot be read from the code. The script loads other code from an address that is not the municipality’s, and when that fails it tries again without end. That is why the home page had not finished loading in our browser after two minutes. What the code from that address does was not checked. We do not publish the address, so that nobody opens it.' } },
      ],
    },
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 7
        { id: 7, station: 'sovet', kind: 'gap', source: page, href: U.agendas, what: {
          mk: 'Страницата „Дневни редови“ наведува шест ставки: „Решение за 34 седница“ до „Решение за 39 седница“, чии датотеки се од мај 2024. Објавите на сајтот имаат повик за 39-та седница од 15.5.2024 и една објава „Решение за 16-та седница“ од 14.10.2026, која не е на страницата за дневни редови. Од конституирањето на новиот совет (објава од 6.11.2025) на страницата нема дневен ред.',
          en: 'The “Agendas” page lists six items: “Decision for the 34th session” to “Decision for the 39th session”, whose files are from May 2024. The site’s posts include a call to the 39th session of 15 May 2024 and one post “Decision for the 16th session” of 14 Oct 2026, which is not on the agendas page. Since the new council was constituted (a post of 6 Nov 2025) the page holds no agenda.' } },
        // 8
        { id: 8, station: 'sovet', kind: 'gap', source: { mk: 'проверено на страницата, 28.12.2026', en: 'checked on the page, 28 Dec 2026' }, href: U.decisions, what: {
          mk: 'Страницата „Усвоени одлуки“ има една датотека, „Донесени акти во 2024“ (206 KB, од 14.5.2024). Пребарувањето за „записник“ враќа 167 објави: во 150 од нив усвојувањето записник е точка од дневниот ред на седница, а меѓу другите има записник од комисија за избор (2023) и од партиципативно тело (2022). Записник од седница на Советот не најдовме. Пребаравме и во менито („Седници“, „Дневни редови“, „Усвоени одлуки“). Страниците „Верификувани документи“ по мандати (2005–2025) ги набројуваат актите седница по седница; записник нема ни таму.',
          en: 'The “Adopted decisions” page has one file, “Acts adopted in 2024” (206 KB, dated 14 May 2024). A search for “записник” (minutes) returns 167 posts: in 150 of them adopting minutes is an item on a session’s agenda, and among the others are the minutes of a selection committee (2023) and of a participation body (2022). We found no minutes of a Council session. We also looked through the menu (“Sessions”, “Agendas”, “Adopted decisions”). The “Verified documents” pages for each council term (2005–2025) list the acts session by session; there are no minutes there either.' } },
        // 9
        { id: 9, station: 'budzet', kind: 'gap', source: page, href: U.programmes, what: {
          mk: 'Страницата „Буџетски програми“ наведува 13 програми, сите за 2024 (датотеки од мај 2024). Програми за 2025 и 2026 не се на страницата, а буџетите за 2025 и 2026 се на страницата „Буџети“.',
          en: 'The “Budget programmes” page lists 13 programmes, all for 2024 (files from May 2024). Programmes for 2025 and 2026 are not on the page, while the budgets for 2025 and 2026 are on the “Budgets” page.' } },
        // 10
        { id: 10, station: 'budzet', kind: 'gap', source: headers, href: U.citizens, what: {
          mk: 'Страницата „Граѓански буџет“ го опишува граѓанскиот буџет како веб-апликација и нуди една датотека, „Граѓански буџет за 2024“ (1 MB, од 30.5.2024). Линк до апликација и верзија за 2025 или 2026 не најдовме на страницата.',
          en: 'The “Citizens’ budget” page describes a citizens’ budget as a web application and offers one file, “Citizens’ budget for 2024” (1 MB, dated 30 May 2024). We found no link to an application and no version for 2025 or 2026 on the page.' } },
        // 11
        { id: 11, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'Националниот портал за јавни набавки наведува 189 склучени договори на Општина Кисела Вода од 2023 наваму, вкупно 1.507.292.511 денари. Најголем дел е за патишта (504,9 милиони), згради (390,7) и осветлување (255,2). Вредноста на договорот не е исто што и исплатено. Порталот означува еден од нив, вреден околу 27,1 милион денари, како раскинат (проверено на 24.12.2026); и тој е во збирот.',
          en: 'The national procurement portal lists 189 contracts concluded by the Municipality of Kisela Voda from 2023 on, 1,507,292,511 denars in all. Most is for roads (504.9 million), buildings (390.7) and lighting (255.2). A contract’s value is not what was paid. The portal marks one of them, worth about 27.1 million denars, as terminated (checked on 24 Dec 2026); it is included in the total.' } },
        // 12
        { id: 12, station: 'budzet', kind: 'gap', source: { mk: 'девет датотеки преземени и броени, 21.12.2026', en: 'nine files downloaded and counted, 21 Dec 2026' }, href: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/02/budzet-2026.pdf', what: {
          mk: "Од датотеките што сајтот ги дава како буџет и сметки, речиси ништо не се пребарува на кирилица. Буџетот за 2026: 1 од 39 страници (38 со латинични кодови). Ребалансот од 24.9.2026: 1 од 49. Буџетот за 2025: 1 од 40. Завршната сметка за 2025: 3 од 102. Годишниот извештај за 2025: 7 од 25 (17 страници без текст). Службениот гласник бр. 10 од 2026: 61 од 108 страници (47 со латинични кодови), а бр. 1: 193 од 232. Датотеките ги преземавме на 21.12.2026 и ги броевме страница по страница. Латинични кодови значи дека текстот е запишан со стар фонт, па пребарување на „буџет“ не го наоѓа; како изгледа страницата зависи од уредот.",
          en: "Of the files the site gives as budgets and accounts, almost nothing can be searched in Cyrillic. The 2026 budget: 1 of 39 pages (38 stored as Latin codes). The revision of 24 Sep 2026: 1 of 49. The 2025 budget: 1 of 40. The 2025 final account: 3 of 102. The 2025 annual report: 7 of 25 (17 pages with no text). Official gazette no. 10 of 2026: 61 of 108 pages (47 as Latin codes), and no. 1: 193 of 232. We downloaded the files on 21 Dec 2026 and counted page by page. Latin codes mean the text is stored with an old font, so a search for “буџет” does not find it; how a page looks depends on the device." } },
      ],
    },
    {
      // added 22 Dec 2026 by checks ACC-02, ACC-06 and ACC-01. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 13
        { id: 13, station: 'izvestaj', kind: 'mistake', source: { mk: 'проверено во прелистувач, по скрипта, 28.12.2026', en: 'checked in a browser, by a script, 28 Dec 2026' }, href: U.home, what: {
          mk: 'На насловната 64 од 76 слики што се линкови немаат опис ниту друг текст, па линкот нема име: читач на екран не кажува каде води. Меѓу нив се логото, извештајот за првите 100 дена и сликите што водат до „uslugi.gov.mk“, народниот правобранител и „Пријави корупција“; 22 водат право до документ. На повеќето од нив натписот е само дел од сликата. Проверено на 28.12.2026.',
          en: 'On the home page 64 of 76 pictures that are links have no description and no other text, so the link has no name: a screen reader does not say where it leads. Among them are the logo, the report on the first 100 days and the pictures that lead to “uslugi.gov.mk”, the Ombudsman and “Report corruption”; 22 lead straight to a document. On most of them the caption is only part of the picture. Checked on 28 December 2026.' } },
        // 14
        { id: 14, station: 'izvestaj', kind: 'mistake', source: { mk: 'пробано само со тастатура, по скрипта во прелистувач, 22.12.2026', en: 'tried with the keyboard alone, by a script in a browser, 22 Dec 2026' }, href: U.home, what: {
          mk: 'Пробано само со тастатура на 22.12.2026. Менито: „Профил“ и „Совет“ се отвораат со празно место, но до „Буџет“, „Е-услуги“ и „Администрација“ не се стигнува со Tab, а стрелките до нив не ги отвораат; под нив има 13 линкови. Известувањето за колачиња се затвора со Enter, но на копчето „Не прифаќај“ не се гледа дека е избрано. Формуларот „Пријавете проблем“: текстот се внесува, но на изборот за начин на одговор и на копчето за испраќање не се гледа дека се избрани (ништо не е испратено). Пребарувањето работи, а линкот до документ се гледа и се отвора.',
          en: 'Tried with the keyboard alone on 22 December 2026. Menu: “Профил” (Profile) and “Совет” (Council) open with the space bar, but Tab never reaches “Буџет” (Budget), “Е-услуги” (E-services) and “Администрација” (Administration), and the arrows beside them do not open them; 13 links sit under them. The cookie notice closes with Enter, but nothing shows that its “Не прифаќај” (Decline) button is chosen. The “Report a problem” form: text can be typed, but the choice of how to be answered and the send button show no focus (nothing was sent). Search works, and a document link can be seen and opened.' } },
        // 15
        { id: 15, station: 'izvestaj', kind: 'mistake', source: browser, href: U.home, what: {
          mk: 'Автоматската проверка (axe-core) на насловната и четири други страници (гласници, буџети, контакти, „Пријавете проблем“) на 22.12.2026 најде на секоја линкови без име: 62 на насловната, а од 3 до 7 на другите. На насловната и на „Пријавете проблем“ има и текст со премал контраст.',
          en: 'The automatic check (axe-core) of the home page and four other pages (gazettes, budgets, contacts, “Report a problem”) on 22 December 2026 found links with no name on each of them: 62 on the home page and 3 to 7 on the others. The home page and “Report a problem” also have text with too little contrast.' } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 27
        { id: 27, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/", what: {
          mk: "Страница со отворени податоци не најдовме на сајтот. Општината е меѓу организациите на националниот портал data.gov.mk, но таму нема ниту една збирка податоци. Проверено на 28.12.2026.",
          en: "No open-data page was found on the site. The municipality is among the organisations on the national portal data.gov.mk, but has no dataset there. Checked on 28 December 2026." } },
        // 28
        { id: 28, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 22.12.2026", en: "checked on the schools’ websites, 22 Dec 2026" }, href: "https://ooupartenijazografski.edu.mk/", what: {
          mk: "На пет училишта во Кисела Вода не најдовме контакт за заштитено пријавување на прочитаните страници („Кирил Пејчиновиќ“, „Невена Георгиева-Дуња“, „Партениј Зографски“, „Кузман Јосифовски-Питу“ и „Св. Климент Охридски“). „Рајко Жинзифов“ го има. Другите не се прочитани. Проверено на 22.12.2026.",
          en: "At five schools in Kisela Voda no contact for protected reporting was found on the pages read (Kiril Pejčinoviḱ, Nevena Georgieva-Dunja, Partenij Zografski, Kuzman Josifovski-Pitu and Sv. Kliment Ohridski). Rajko Žinzifov has one. The others were not read. Checked on 22 December 2026." } },
        // 29
        { id: 29, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/", what: {
          mk: "На сајтот може да се испрати прашање до градоначалникот и до советниците. Прашања и одговори се објавени на страницата „Дискусии“, со датуми од 2015 до февруари 2022; понови не најдовме. До неа не најдовме линк од насловната. Проверено на 28.12.2026.",
          en: "Questions can be sent on the site to the mayor and to councillors. Questions and answers are published on the “Discussions” page, dated from 2015 to February 2022; we found none newer. We found no link to it from the home page. Checked on 28 December 2026." } },
        // 30
        { id: 30, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/формулари-и-жиро-сметки/", what: {
          mk: "Страницата „Формулари и жиро-сметки“ нуди околу 50 датотеки за преземање. Дали барањата мора да се донесат лично не е проверено.",
          en: "The “Forms and bank accounts” page offers about 50 files to download. Whether requests must be brought in person was not checked." } },
        // 31
        { id: 31, station: "popravi", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/prijavete-problem/", what: {
          mk: "Проблем се пријавува преку формулар на „Пријавете проблем“ (вид, име, возраст, пол, место и слика). Пријавените проблеми и нивниот исход не се прикажуваат. Проверено на 22.12.2026.",
          en: "A problem is reported through a form on “Report a problem” (type, name, age, sex, place and picture). Reported problems and their outcome are not shown. Checked on 22 December 2026." } },
        // 32
        { id: 32, station: "izvestaj", kind: "mistake", source: { mk: "проверка на линковите, двапати, 22.12.2026", en: "a test of the links, twice, 22 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/", what: {
          mk: "Од насловната, линкот до станицата за квалитет на воздухот (aqi-online.com) дава „404, страницата не е пронајдена“, а ГИС порталот за извод од план не се отвори (одговор 403). Пробано двапати на 22.12.2026.",
          en: "From the home page, the link to the air-quality station (aqi-online.com) gives “404, page not found”, and the GIS portal for an extract from a plan did not open (answer 403). Tried twice on 22 December 2026." } },
        // 33
        { id: 33, station: "izvestaj", kind: "gap", source: { mk: "проверено во прелистувач, по скрипта, 22.12.2026", en: "checked in a browser, by a script, 22 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/", what: {
          mk: "На насловната страница не го најдовме бројот 112 за итни случаи, ни во текстот ни на сликите. Проверено во прелистувач на 22.12.2026.",
          en: "The emergency number 112 was not found on the home page, in the text or in the pictures. Checked in a browser on 22 December 2026." } },
        // 34
        { id: 34, station: "vesti", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinakiselavoda.gov.mk/", what: {
          mk: "Буџетот за 2026 е изменет на 22.5. и на 10.9.2026. Објава со свој наслов за измените не најдовме: пребарувањето за „ребаланс“ на 22.12.2026 не даде ниту една од 2026 година.",
          en: "The 2026 budget was changed on 22 May and 10 September 2026. No post under its own headline was found for the changes: a search for “ребаланс” on 22 December 2026 gave none from 2026." } },
      ],
    },
  ],
  // 6: withdrawn on 20 Dec 2026 before any publication. It said number 3 of the 2024 gazette had no link; the page does link it (to a file on Google Drive, not on the site). Never reused.
  // 17 to 19: never given to a finding; the contract amendments of 21 Dec 2026 were numbered from 20.
  withdrawn: [6], unused: [17, 18, 19],
  walk: [], leftOut: [], ideas: [],
}
