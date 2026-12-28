/**
 * What was found on the website of the Municipality of Butel, in Macedonian and English. First draft, 18 Dec 2026 (piece 6a): not yet checked
 * a second time (6b) and not reviewed by a person. Sources: the pages of opstinabutel.gov.mk opened on 18 Dec 2026, the site's public
 * page and news lists (the WordPress interface the site publishes), and the automatic reading in kit/audits/butel.json.
 * A finding's number is its place in this file; classification, headlines and certainty use it.
 * No private individuals' names, even where the sources publish them. Nothing here says why anything was published.
 */
import type { Findings, Town } from '../../town/types'

const B = 'https://opstinabutel.gov.mk'
export const U = {
  home: `${B}/`,
  cart: `${B}/cart/`,
  sample: `${B}/sample-page/`,
  soon: `${B}/coming-soon/`,
  home7: `${B}/home-7/`,
  news: `${B}/wp-json/wp/v2/posts?per_page=100&_fields=date,link,title`,
  gazette: `${B}/%d1%81%d0%bb%d1%83%d0%b6%d0%b1%d0%b5%d0%bd-%d0%b3%d0%bb%d0%b0%d1%81%d0%bd%d0%b8%d0%ba-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0-%d0%b1%d1%83%d1%82%d0%b5%d0%bb/`,
  minutes: `${B}/%d0%b7%d0%b0%d0%bf%d0%b8%d1%81%d0%bd%d0%b8%d1%86%d0%b8-%d0%be%d0%b4-%d1%81%d0%be%d0%b2%d0%b5%d1%82/`,
  agendas: `${B}/%d0%b4%d0%bd%d0%b5%d0%b2%d0%b5%d0%bd-%d1%80%d0%b5%d0%b4-%d0%bd%d0%b0-%d1%81%d0%b5%d0%b4%d0%bd%d0%b8%d1%86%d0%b8/`,
  budget2025: `${B}/%d0%b1%d1%83%d1%9f%d0%b5%d1%82-2025-%d0%b3%d0%be%d0%b4%d0%b8%d0%bd%d0%b0/`,
  annual2022: `${B}/%d0%b3%d0%be%d0%b4%d0%b8%d1%88%d0%b5%d0%bd-%d0%b8%d0%b7%d0%b2%d0%b5%d1%88%d1%82%d0%b0%d1%98-2022-%d0%b3%d0%be%d0%b4%d0%b8%d0%bd%d0%b0/`,
  quarterly2025: `${B}/k%d0%b2%d0%b0%d1%80%d1%82%d0%b0%d0%bb%d0%bd%d0%b8-%d0%b8%d0%b7%d0%b2%d0%b5%d1%88%d1%82%d0%b0%d0%b8-2022-%d0%b3%d0%be%d0%b4%d0%b8%d0%bd%d0%b0-1-3/`,
}

const page = { mk: 'проверено во прелистувач и во изворниот код, 18.12.2026', en: 'checked in a browser and in the page source, 18 Dec 2026' }
const list = { mk: 'јавната листа на објави на сајтот, проверена 18.12.2026', en: 'the site’s public list of posts, checked 18 Dec 2026' }
const files = { mk: 'линковите кон документите, проверени со барање за заглавие (без превземање), 18.12.2026', en: 'the document links, checked with a header request (nothing downloaded), 18 Dec 2026' }
const schoolPages = { mk: 'страниците на општината за училиштата и градинките, прочитани преку јавната листа на страници, 18.12.2026', en: 'the municipality’s pages for its schools and kindergartens, read through the site’s public list of pages, 18 Dec 2026' }
const newest = { mk: 'датотеките преземени и страниците избројани со програм за извлекување текст, 19.12.2026', en: 'the files downloaded and their pages counted with a text-extraction program, 19 Dec 2026' }
const docs = { mk: 'датотеките преземени и страниците избројани со програм за извлекување текст, 18.12.2026 (ништо не се чува)', en: 'the files downloaded and their pages counted with a text-extraction program, 18 Dec 2026 (nothing is kept)' }
const auto = { mk: 'автоматски преглед на сајтот и отворање на страниците, 18.12.2026', en: 'automatic scan of the site and opening of the pages, 18 Dec 2026' }

export const FINDINGS: Findings = {
  scope: { mk: 'Сајтот на Општина Бутел (opstinabutel.gov.mk), проверен на 18.12.2026: 158 страници и сите 2.140 објави (само наслов и адреса). Дел од документите се преброени; училиштата и градинките не се прегледани. Секој наод има извор. Имиња на приватни лица не објавуваме.', en: 'The website of the Municipality of Butel (opstinabutel.gov.mk), checked on 18 Dec 2026: 158 pages and all 2,140 posts (title and address only). Some of the documents were counted; the schools and kindergartens have not been read. Every finding has a source. We don’t publish private individuals’ names.' },
  key: [],
  keyPhysical: [],
  withdrawn: [8], // the menu links the 2026 budget and the newer annual reports (19 Dec 2026)
  groups: [
    {
      id: 'website', title: { mk: 'Веб-страницата', en: 'The website' }, items: [
        // 1
        { id: 1, station: 'izvestaj', kind: 'mistake', source: page, href: U.home, what: {
          mk: 'Во изворниот код на насловната, веднаш по почетокот на страницата, има скриен блок текст сместен надвор од екранот (9.278 пиксели лево). Блокот содржи реклами за онлајн коцкање на повеќе јазици и линкови до 10 други сајтови за коцкање. Посетителот не го гледа, но го содржи кодот на страницата.',
          en: 'In the source of the home page, right after the start of the page, there is a block of text placed off the screen (9,278 pixels to the left). It holds promotional text about online gambling in several languages and links to 10 other gambling websites. A visitor does not see it, but the page’s code contains it.' } },
        // 2
        { id: 2, station: 'vesti', kind: 'mistake', source: list, href: U.news, what: {
          mk: 'Од 10.823 објави на сајтот (проверени на 28.12.2026), 9.627 носат датум од декември 2026; најмалку 5.100 од нив имаат во насловот или во адресата еден од зборовите „casino“, „bet“, „slot“, „poker“ или „jackpot“ (со повеќе зборови за коцкање бројот е поголем) и се на странски јазици. Такви зборови имаат и 124 од другите 1.196 објави, датирани пред декември 2026. Броевите растат во текот на денот.',
          en: 'Of 10,823 posts on the site (checked on 28 Dec 2026), 9,627 carry a date in December 2026; at least 5,100 of them have one of the words “casino”, “bet”, “slot”, “poker” or “jackpot” in the title or the address (with more gambling words the number is higher) and are in foreign languages. 124 of the other 1,196 posts, dated before December 2026, have such a word too. The numbers grow during the day.' } },
        // 3
        { id: 3, station: 'izvestaj', kind: 'mistake', source: auto, href: U.cart, what: {
          mk: 'Шест страници од продавница (кошничка, плаќање, моја сметка, двојно) се отворени и може да се најдат на сајтот на општината, иако општината нема продавница.',
          en: 'Six shop pages (cart, checkout, my account, each twice) open and can be found on the municipality’s site, although the municipality has no shop.' } },
        // 4
        { id: 4, station: 'izvestaj', kind: 'mistake', source: auto, href: U.sample, what: {
          mk: 'Остануваат отворени страници од шаблонот на сајтот: „Sample Page“, осум пробни насловни („Home 2“ до „Home 9“), „Contact 2“ и две страници „наскоро“ („Coming Soon“ и „landing page“), со англиски текст од изработувачот на шаблонот.',
          en: 'Pages from the site’s template stay open: “Sample Page”, eight trial home pages (“Home 2” to “Home 9”), “Contact 2” and two “soon” pages (“Coming Soon” and “landing page”), with English text from the template’s maker.' } },
        // 5
        { id: 5, station: 'izvestaj', kind: 'mistake', source: page, href: U.home, what: {
          mk: 'Линковите на насловната до страниците на членовите на советот (17 линкови) одговараат со „не е пронајдено“ (404).',
          en: 'The links on the home page to the pages of the members of the council (17 links) answer “not found” (404).' } },
        // 6
        { id: 6, station: 'izvestaj', kind: 'mistake', source: page, href: U.home, what: {
          mk: 'Во изворниот код на насловната има ознака за скрипта што вчитува датотека од адреса надвор од општината и скриени рамки што вчитуваат страница од друга таква адреса. Исто така, 104 од 158-те страници на сајтот во својата содржина носат блок код што, само кога прелистувачот се јавува како iPhone или iPad, го покрива екранот 25 секунди со слој налик на вчитување и на секои неколку секунди додава скрипта од друга адреса. Скриптите од другите адреси не се преземени и не се извршени, па не се знае што прават; тука е опишано само што стои во кодот на страниците.',
          en: 'In the source of the home page there is a script tag that loads a file from an address outside the municipality, and hidden frames that load a page from another such address. In addition, 104 of the site’s 158 pages carry in their content a block of code that, only when the browser identifies itself as an iPhone or iPad, covers the screen for 25 seconds with a loading-style layer and every few seconds adds a script from another address. The scripts from the other addresses were not downloaded or run, so what they do is not known; this only describes what is in the pages’ code.' } },
        // 7
        { id: 7, station: 'izvestaj', kind: 'mistake', source: { mk: 'линковите кон документите, проверени со барање за заглавие (без превземање), 28.12.2026', en: 'the document links, checked with a header request (nothing downloaded), 28 Dec 2026' }, href: U.minutes, what: {
          mk: 'Од 458 различни адреси на документи на страниците и во објавите на сајтот, 33 одговараат „не е пронајдено“ (404): 14 записници од комисии, 7 одлуки за градежно земјиште од 2005, 6 записници од седници на Советот (6. седница 2026; 1. 2025; 52., 40. и 37. 2024; 34. 2023), 3 дневни реда (10. седница 2026; 3. и 4. 2025), 2 службени гласници (бр. 2 од 2026 и бр. 15 од 2023) и еден линк за квартален извештај (трет квартал 2025) составена од две адреси залепени заедно.',
          en: 'Of 458 different document addresses on the site’s pages and in its posts, 33 answer “not found” (404): 14 committee minutes, 7 land decisions from 2005, 6 minutes of Council sessions (6th session 2026; 1st 2025; 52nd, 40th and 37th 2024; 34th 2023), 3 agendas (10th session 2026; 3rd and 4th 2025), 2 official gazettes (no. 2 of 2026 and no. 15 of 2023) and one quarterly-report link (third quarter 2025) made of two addresses joined together.' } },
        // 9
        { id: 9, station: 'sovet', kind: 'gap', source: files, href: U.gazette, what: {
          mk: 'На страницата за службениот гласник за 2025 се наведени бројките од 1 до 14 и од 17 до 19; бр. 15 и 16 ги нема. Три наведени броја ја отвораат датотеката на друг број: „бр. 9“ ја отвора датотеката на бр. 7, „бр. 13“ на бр. 12 и „бр. 18“ на бр. 19. За 2026, линкот „бр. 10, септември“ отвора датотека идентична со онаа за бр. 9 (ист размер, ист првиот лист: „Број 09, август 2026“), па бр. 10 не се наоѓа; линкот за бр. 2 не се отвора (404), иако датотеката постои на сличната адреса „…02-2026.pdf“. Датотеките за бр. 9, 13 и 18 од 2025 постојат на сопствените адреси, но не се поврзани; на адресите за бр. 15 и 16 нема датотека.',
          en: 'The page of the official gazette for 2025 lists numbers 1 to 14 and 17 to 19; numbers 15 and 16 are not there. Three listed numbers open the file of another number: “no. 9” opens the file of no. 7, “no. 13” that of no. 12 and “no. 18” that of no. 19. For 2026, the link “no. 10, September” opens a file identical to the one for no. 9 (same size, same first sheet: “Number 09, August 2026”), so no. 10 is not found; the link for no. 2 does not open (404), although the file exists at the similar address “…02-2026.pdf”. The files for nos. 9, 13 and 18 of 2025 exist at their own addresses but are not linked; there is no file at the addresses for nos. 15 and 16.' } },
        // 10
        { id: 10, station: 'sovet', kind: 'gap', source: docs, href: U.gazette, what: {
          mk: 'Од броевите 1 до 9 на службениот гласник за 2026 (бр. 2 преку точната адреса), во пет голем дел од страниците немаат текст што се пребарува: бр. 1 има 102 од 149 такви страници, бр. 3 има 118 од 254, бр. 4 има 105 од 214, бр. 5 има 68 од 76 и бр. 7 има 108 од 189. Заедно, 505 од 1.025 страници немаат текст, а 16 се со латинични кодови.',
          en: 'Of issues 1 to 9 of the 2026 official gazette (no. 2 at its correct address), five have a large share of pages with no searchable text: no. 1 has 102 of 149 such pages, no. 3 has 118 of 254, no. 4 has 105 of 214, no. 5 has 68 of 76 and no. 7 has 108 of 189. Together, 505 of 1,025 pages have no text, and 16 are stored as Latin codes.' } },
        // 11
        { id: 11, station: 'sovet', kind: 'gap', source: docs, href: `${B}/%d1%81%d1%82%d0%b0%d1%82%d1%83%d1%82-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0-%d0%b1%d1%83%d1%82%d0%b5%d0%bb/`, what: {
          mk: 'Статутот на општината (датотека од 38 страници) и Деловникот на Советот (32 страници) не се пребаруваат со кирилица: текстот во нив е со латинични кодови. Читлива страница со кирилица во Статутот: 0 од 38; во Деловникот: 0 од 32. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The municipality’s Statute (a file of 38 pages) and the Council’s Rules of Procedure (32 pages) cannot be searched in Cyrillic: the text in them is stored as Latin codes. Pages readable in Cyrillic in the Statute: 0 of 38; in the Rules of Procedure: 0 of 32. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        // 12
        { id: 12, station: 'budzet', kind: 'gap', source: docs, href: `${B}/KvartalniIzvestai/1kvartal2026.pdf`, what: {
          mk: 'Кварталниот извештај за првиот квартал од 2026 (датотека од 7 страници) е скениран: ниту една страница нема текст што се пребарува.',
          en: 'The quarterly report for the first quarter of 2026 (a file of 7 pages) is a scan: no page has searchable text.' } },
        // 13
        { id: 13, station: 'budzet', kind: 'gap', source: newest, href: `https://opstinabutel.gov.mk/wp-content/uploads/2026/01/Budzet2026.pdf`, what: {
          mk: 'Од 32 страници на датотеката што менито ја дава како буџет за 2026, на кирилица се пребаруваат 2; на 30 текстот е со латинични кодови. Од 108 страници на годишниот извештај за 2025, се пребаруваат 49; на 58 текстот е со латинични кодови, а 1 страница нема текст. Датотеките не ги содржат старите фонтови, па изгледот на таквите страници зависи од уредот. Насловната страница на буџетот гласи „Предлог - буџет“. Истиот проблем го имаат и постарите извештај за 2022 и буџет за 2025.',
          en: 'Of the 32 pages of the file the menu gives as the 2026 budget, 2 can be searched in Cyrillic; on 30 the text is stored as Latin codes. Of the 108 pages of the 2025 annual report, 49 can be searched; on 58 the text is stored as Latin codes and 1 page has no text. The files do not contain the old fonts, so how such a page looks depends on the device. The cover of the budget file reads “Proposed budget”. The older 2022 report and 2025 budget have the same problem.' } },
        // 14
        { id: 14, station: 'izvestaj', kind: 'gap', source: schoolPages, href: `${B}/%d0%be%d0%be%d1%83-%d0%b6%d0%b8%d0%b2%d0%ba%d0%be-%d0%b1%d1%80%d0%b0%d1%98%d0%ba%d0%be%d0%b2%d1%81%d0%ba%d0%b8/`, what: {
          mk: 'На страниците на општината за основните училишта и за градинката „11 Октомври“ контактот е на бесплатна приватна пошта (yahoo.com, gmail.com или hotmail.com) кај 7 од 8 основни училишта и кај сите 5 клона на градинката. Три од училиштата наведуваат и адреса на schools.mk; едно училиште има само таква.',
          en: 'On the municipality’s pages for its primary schools and for the “11 Oktomvri” kindergarten, the contact is on a free private mailbox (yahoo.com, gmail.com or hotmail.com) for 7 of 8 primary schools and for all 5 branches of the kindergarten. Three of the schools also give a schools.mk address; one school has only such an address.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 15
        { id: 15, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: на имињата не се гледа дека се избрани, а подменијата не се отвораат ни со фокус, ни со Enter (ја отвора линкот), ни со стрелка надолу или празно место. Пребарувањето: до лупата не се стигнува со Tab, па полето не се отвора. Документот и формуларот „Пријави проблем“: барањето за документот тргна и полињата се пополнуваат, но на линкот, на паѓачката листа и на копчето „Испрати“ не се гледа дека се избрани (ништо не е испратено). Известување за колачиња не се појави. Пред менито, првите десет притискања на Tab одат на невидливи линкови кон страници за обложување (види наод 1).",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: nothing shows which name is chosen, and the submenus open neither on focus, nor with Enter (it follows the link), nor with the down arrow or space. Search: Tab never reaches the magnifier, so the search field cannot be opened. Document and the “Report a problem” form: the request for the file was made and the fields can be filled in, but the file link, the drop-down and the send button show no focus (nothing was sent). No cookie notice appeared. Before the menu, the first ten presses of Tab go to invisible links to gambling sites (see finding 1)." } },
      ],
    },
    {
      // added 19 Dec 2026 by checks ACC-01, ACC-02 and ACC-05; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 16
        { id: 16, station: 'izvestaj', kind: 'gap', source: { mk: "пребарување на сајтот, по скрипта, 19.12.2026", en: "a search of the site, by a script, 19 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: { mk: "На 19.12.2026 ги прегледавме линковите на насловната и пребаравме низ сајтот за „пристапност“, „pristapnost“ и „accessibility“. Не најдовме изјава за пристапност; пребарувањето за „accessibility“ враќа само објави за коцкање. Законот за пристапност бара секоја општина да објави изјава за пристапност: што на сајтот не е пристапно, зошто, каква замена има и каде да се пријави пречка.", en: "On 19 December 2026 we looked through the links on the home page and searched the site for “пристапност”, “pristapnost” and “accessibility”. We found no accessibility statement; the search for “accessibility” returns only gambling posts. The accessibility law requires every municipality to publish an accessibility statement: what on the site is not accessible, why, what alternative there is, and where to report a barrier." } },
        // 17
        { id: 17, station: 'izvestaj', kind: 'mistake', source: { mk: "проверено во прелистувач, по скрипта, 19.12.2026", en: "checked in a browser, by a script, 19 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: { mk: "Логото на насловната е линк без опис, па линкот нема име. Линкот води кон демонстрацискиот сајт на шаблонот (demo.ovathemes.com), а не кон општината. Проверено на 19.12.2026.", en: "A logo on the home page is a link with no description, so the link has no name. It leads to the site template’s demonstration site (demo.ovathemes.com), not to the municipality. Checked on 19 December 2026." } },
        // 18
        { id: 18, station: 'izvestaj', kind: 'mistake', source: { mk: "проверено во прелистувач, по скрипта, 19.12.2026", en: "checked in a browser, by a script, 19 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: { mk: "Автоматската проверка (axe-core) на насловната и четири други страници на 19.12.2026 најде на секоја линкови без име (на насловната 9) и премал контраст на боите. На насловната има и слика без опис.", en: "The automatic check (axe-core) of the home page and four other pages on 19 December 2026 found on each of them links with no name (9 on the home page) and too little colour contrast. The home page also has a picture without a description." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 29
        { id: 29, station: "vesti", kind: "mistake", source: { mk: "споредба на веста и датотеката со буџетот, 22.12.2026", en: "the post compared with the budget file, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/wp-content/uploads/2026/01/Budzet2026.pdf", what: {
          mk: "Веста од 26.12.2025 вели дека 63% од буџетот за 2026 се за капитални проекти. Во датотеката со буџетот што ја објави општината (предлогот) капиталните расходи се 144.804.089 од 847.342.000 денари, односно 17%, а платите и надоместоците 514.673.000, односно 61%.",
          en: "The post of 26 December 2025 says that 63% of the 2026 budget is for capital projects. In the budget file the municipality published (the proposal), capital spending is 144,804,089 of 847,342,000 denars, or 17%, and pay and allowances are 514,673,000, or 61%." } },
        // 30
        { id: 30, station: "budzet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/отворени-податоци/", what: {
          mk: "Страницата „Отворени податоци“ содржи контакти и текст за заштита од пожари, а не податоци. Меѓу организациите на националниот портал data.gov.mk ја нема. Проверено на 22.12.2026.",
          en: "The “Open data” page holds contacts and a text on fire safety, not data. It is not among the organisations on the national portal data.gov.mk. Checked on 22 December 2026." } },
        // 31
        { id: 31, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/записници-од-совет/", what: {
          mk: "На страницата со записници за актуелниот Совет ги нема записниците од 2., 3. и 4. седница. Најновиот е од 16. седница (30.10.2026). Проверено на 22.12.2026.",
          en: "On the page of minutes, those of the 2nd, 3rd and 4th sessions of the current Council are missing. The newest is of the 16th session (30 October 2026). Checked on 22 December 2026." } },
        // 32
        { id: 32, station: "sovet", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: {
          mk: "Покрај советниците на насловната има е-пошта, но на прикажаните пет таа е на приватен давател (на пример gmail.com), а не на општината. Проверено на 22.12.2026.",
          en: "Councillors on the home page have an e-mail address, but for the five shown it is with a private provider (for example gmail.com), not the municipality’s. Checked on 22 December 2026." } },
        // 33
        { id: 33, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/слободен-пристап-до-информации/", what: {
          mk: "На страницата „Слободен пристап до информации“ најновиот годишен извештај е за 2024. Извештај за 2025 и список на информации што ги има општината не најдовме. Проверено на 22.12.2026.",
          en: "On the “Free access to information” page the newest yearly report is for 2024. No report for 2025 and no list of the information the municipality holds were found. Checked on 22 December 2026." } },
        // 34
        { id: 34, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 28.12.2026", en: "checked on the schools’ websites, 28 Dec 2026" }, href: "https://zhivkobrajkovski.edu.mk/", what: {
          mk: "На сајтовите на три општински основни училишта во Бутел („Ацо Шопов“, „Св. Климент Охридски“ и „Живко Брајковски“) не најдовме контакт за заштитено пријавување. Сајтовите на „Гоце Делчев“, „Лиман Каба“ и „Панајот Гиновски“ не се отворија. Контакт не најдовме ни на сајтот на градинката „11 Октомври“. Проверено на 28.12.2026.",
          en: "On the sites of three municipal primary schools in Butel (Aco Šopov, Sv. Kliment Ohridski and Živko Brajkovski) no contact for protected reporting was found. The sites of Goce Delčev, Liman Kaba and Panajot Ginovski did not open. No contact was found on the site of the 11 Oktomvri kindergarten either. Checked on 28 December 2026." } },
        // 35
        { id: 35, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/формулари/", what: {
          mk: "Страницата „Формулари“ нуди 29 датотеки за преземање и нема барање што се пополнува и испраќа преку интернет. Дали треба да се донесат лично не е проверено.",
          en: "The “Forms” page offers 29 files to download and has no request that is filled in and sent online. Whether they must be brought in person was not checked." } },
        // 36
        { id: 36, station: "popravi", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/пријави-проблем/", what: {
          mk: "Проблем се пријавува преку формулар на „Пријави проблем“ (име, е-пошта, телефон, вид, опис и датотека). Пријавените проблеми и нивниот исход не се прикажуваат. Проверено на 22.12.2026.",
          en: "A problem is reported through a form on “Report a problem” (name, e-mail, telephone, type, description and file). Reported problems and their outcome are not shown. Checked on 22 December 2026." } },
        // 37
        { id: 37, station: "izvestaj", kind: "gap", source: { mk: "проверено во прелистувач, по скрипта, 22.12.2026", en: "checked in a browser, by a script, 22 Dec 2026" }, href: "https://opstinabutel.gov.mk/", what: {
          mk: "На насловната страница не го најдовме бројот 112 за итни случаи, ни во текстот ни на сликите. Проверено во прелистувач на 22.12.2026.",
          en: "The emergency number 112 was not found on the home page, in the text or in the pictures. Checked in a browser on 22 December 2026." } },
      ],
    },
  ],
  walk: [], leftOut: [], ideas: [],
}

/** number: [topic, kind of problem] */
export const CLASSIFICATION: NonNullable<Town['classification']> = {
  1: ['websites', 'wrong'], 2: ['websites', 'wrong'], 3: ['websites', 'wrong'], 4: ['websites', 'wrong'], 5: ['websites', 'cant-open'], 6: ['websites', 'wrong'], 7: ['websites', 'cant-open'], 9: ['decisions', 'not-found'], 10: ['decisions', 'cant-read'], 11: ['decisions', 'cant-read'], 12: ['money', 'cant-read'], 13: ['money', 'cant-read'], 14: ['websites', 'wrong'],
  15: ['websites', 'wrong'], // ACC-06, not reviewed
  16: ['websites', 'not-found'],
  17: ['websites', 'wrong'],
  18: ['websites', 'wrong'],
  29: ['money', 'wrong'], // MON-03, not reviewed
  30: ['rights', 'not-found'], // OPD-01, not reviewed
  31: ['decisions', 'not-found'], // DEC-03, not reviewed
  32: ['decisions', 'only-part'], // ACT-01, not reviewed
  33: ['rights', 'out-of-date'], // RTK-06, not reviewed
  34: ['schools', 'not-found'], // ACT-04, not reviewed
  35: ['services', 'not-found'], // SRV-02, not reviewed
  36: ['services', 'only-part'], // SRV-04, not reviewed
  37: ['environment', 'not-found'], // SAF-01, not reviewed
}

export const HEADLINES: NonNullable<Town['headlines']> = {
  1: { mk: 'Скриен текст за коцкање на насловната', en: 'Hidden gambling text on the home page' },
  2: { mk: 'Повеќето нови објави се за коцкање', en: 'Most new posts are about gambling' },
  3: { mk: 'Страници од продавница, а нема продавница', en: 'Shop pages, but there is no shop' },
  4: { mk: 'Пробни страници од шаблонот се отворени', en: 'Template trial pages are open' },
  5: { mk: 'Линковите на насловната до советниците водат до непостоечки страници', en: 'The home-page links to the councillors lead to missing pages' },
  6: { mk: 'Скрипти од адреси надвор од општината на сајтот', en: 'Scripts from outside addresses on the site' },
  7: { mk: '33 линкови кон документи водат до „не е пронајдено“', en: '33 document links lead to “not found”' },
  9: { mk: 'Во гласникот за 2025 недостасуваат два броја', en: 'Two numbers missing in the 2025 gazette' },
  10: { mk: 'Службениот гласник за 2026 е делумно скениран', en: 'The 2026 official gazette is partly a scan' },
  11: { mk: 'Статутот и Деловникот не се пребаруваат со кирилица', en: 'The Statute and Rules of Procedure cannot be searched in Cyrillic' },
  12: { mk: 'Кварталниот извештај за 2026 е скениран', en: 'The 2026 quarterly report is a scan' },
  13: { mk: 'Буџетот за 2026 и извештајот за 2025 не се пребаруваат целосно', en: 'The 2026 budget and the 2025 annual report cannot be fully searched' },
  14: { mk: 'Училиштата и градинката се на бесплатна приватна пошта', en: 'Schools and the kindergarten are on free private mail' },
  15: { mk: "Подменијата и пребарувањето не можат да се отворат со тастатура", en: "Submenus and search cannot be opened with a keyboard" }, // ACC-06, not reviewed
  16: { mk: "Нема изјава за пристапност на сајтот", en: "The site has no accessibility statement" },
  17: { mk: "Слика-линк на насловната нема име за читачите на екран", en: "A picture link on the home page has no name for a screen reader" },
  18: { mk: "Линкови без име и слаб контраст на тестираните страници", en: "Links with no name and weak contrast on the tested pages" },
  30: { mk: "Не најдовме отворени податоци", en: "No open data was found" },
  33: { mk: "Нема извештај за 2025 ни список на информации", en: "No report for 2025 and no list of information" },
  35: { mk: "Барањата се датотеки за преземање", en: "Requests are files to download" },
  36: { mk: "Проблем се пријавува, но не се гледа што било понатаму", en: "A problem can be reported, but not followed" },
  37: { mk: "Бројот 112 не е на насловната", en: "The number 112 is not on the home page" },
}
