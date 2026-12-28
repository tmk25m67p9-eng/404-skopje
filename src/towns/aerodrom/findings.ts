/**
 * What was found on the website of the Municipality of Aerodrom, in Macedonian and English.
 * Sources: the pages of aerodrom.gov.mk read on 18 Dec 2026 (through the site's own data interface and, for lists that load more
 * on a click, in a browser with pictures blocked); public documents downloaded that day for counting pages (docs/unattended/downloads/aerodrom.csv,
 * not kept); an automatic check of five pages (axe-core, width, language, requests to other hosts); the national procurement portal (contracts.json).
 * A finding's number is its place in this file (1, 2, 3 …); register.ts, cards.json and the other files use it. A number is never reused.
 * No private individuals' names. NOT approved by a person: written by an unattended run on 18 Dec 2026. Marked reviewed on 19 Dec 2026 without being read.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

const S = 'https://aerodrom.gov.mk'
export const U = {
  home: `${S}/`,
  quarterly: `${S}/%d0%ba%d0%b2%d0%b0%d1%80%d1%82%d0%b0%d0%bb%d0%bd%d0%b8-%d0%b8%d0%b7%d0%b2%d0%b5%d1%88%d1%82%d0%b0%d0%b8/`,
  budget: `${S}/%d0%b1%d1%83%d1%9f%d0%b5%d1%82/`,
  annualAccounts: `${S}/%d0%b3%d0%be%d0%b4%d0%b8%d1%88%d0%bd%d0%b8-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/`,
  finalAccounts: `${S}/%d0%b7%d0%b0%d0%b2%d1%80%d1%88%d0%bd%d0%b8-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/`,
  infoList: `${S}/%d0%bb%d0%b8%d1%81%d1%82%d0%b0-%d0%bd%d0%b0-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/`,
  councilActs: `${S}/%d0%b0%d0%ba%d1%82%d0%b8-%d0%bd%d0%b0-%d1%81%d0%be%d0%b2%d0%b5%d1%82%d0%be%d1%82/`,
  minutes: `${S}/%d0%b7%d0%b0%d0%bf%d0%b8%d1%81%d0%bd%d0%b8%d1%86%d0%b8/`,
  gazettes: `${S}/municipality-official-gazettes/`,
  contacts: `${S}/%d0%ba%d0%be%d0%bd%d1%82%d0%b0%d0%ba%d1%82-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8/`,
  contactForm: `${S}/kontakt/`,
  eServices: `${S}/%d0%b5-%d1%83%d1%81%d0%bb%d1%83%d0%b3%d0%b8/`,
  map: `${S}/%d0%ba%d0%b0%d1%80%d1%82%d0%b0/`,
  structure: `${S}/%d1%81%d1%82%d1%80%d1%83%d0%ba%d1%82%d1%83%d1%80%d0%b0/`,
  privacy: `${S}/privacy-policy/`,
  cookies: `${S}/%d0%bf%d0%be%d0%bb%d0%b8%d1%82%d0%b8%d0%ba%d0%b0-%d0%b7%d0%b0-%d0%ba%d0%be%d1%80%d0%b8%d1%81%d1%82%d0%b5%d1%9a%d0%b5-%d0%ba%d0%be%d0%bb%d0%b0%d1%87%d0%b8%d1%9a%d0%b0-cookies/`,
  urbanism: `${S}/%d1%83%d1%80%d0%b1%d0%b0%d0%bd%d0%b8%d0%b7%d0%b0%d0%bc/`,
  council: `${S}/sovet/`,
  history: `${S}/%d0%b8%d1%81%d1%82%d0%be%d1%80%d0%b8%d1%98%d0%b0-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0%d1%82%d0%b0/`,
  portal: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0',
  sessionNotice: `${S}/category/%d1%81%d0%b5%d0%b4%d0%bd%d0%b8%d1%86%d0%b8/`,
}

const pdf = { mk: 'документите преземени од сајтот и бројани, 18.12.2026', en: 'documents downloaded from the site and counted, 18 Dec 2026' }
const page = { mk: 'проверено на страницата, 18.12.2026', en: 'checked on the page, 18 Dec 2026' }
const browser = { mk: 'проверено во прелистувач, 18.12.2026', en: 'checked in a browser, 18 Dec 2026' }
const auto = { mk: 'автоматска проверка во прелистувач (axe-core), 18.12.2026', en: 'automatic check in a browser (axe-core), 18 Dec 2026' }
const portal = { mk: 'e-nabavki.gov.mk, 18.12.2026', en: 'e-nabavki.gov.mk, 18 Dec 2026' }
const news = { mk: 'објавите за седниците на сајтот, 18.12.2026', en: 'the session notices on the site, 18 Dec 2026' }

export const FINDINGS: Findings = {
  scope: {
    mk: 'Сајтот на Општина Аеродром (aerodrom.gov.mk), проверен на 18 декември 2026. Секој наод има извор. Училиштата, градинките и јавното претпријатие не се читани на ова ниво.',
    en: 'The website of the Municipality of Aerodrom (aerodrom.gov.mk), checked on 18 December 2026. Every finding has a source. The schools, kindergartens and the public company were not read at this level.',
  },
  key: [], keyPhysical: [],
  areas: AREAS,
  groups: [
    {
      id: 'documents', title: { mk: 'Документи и пари', en: 'Documents and money' }, items: [
        // 1
        { id: 1, station: 'budzet', kind: 'gap', source: pdf, href: U.quarterly, what: {
          mk: 'Кварталниот извештај за 2025 (20 страници) не може да се пребарува по податоците: 8 страници (3, 4, 8, 9, 13, 14, 18 и 19) се слики, а другите 12 имаат таблици со текст со латинични кодови од стар фонт („Osnovni plati“ наместо „Основни плати“); на нив само неколку зборови од образецот (од 4 до 37 по страница) се на кирилица. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The 2025 quarterly report (20 pages) cannot be searched for its figures: 8 pages (3, 4, 8, 9, 13, 14, 18 and 19) are pictures, and the other 12 hold their tables as Latin codes from an old font (“Osnovni plati” for “Основни плати”); on them only a few words of the form (4 to 37 a page) are in Cyrillic. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        // 2
        { id: 2, station: 'budzet', kind: 'gap', source: pdf, href: U.annualAccounts, what: {
          mk: 'Годишната сметка за 2025 е поделена на 18 датотеки; од четири прочитани (1, 2, 9 и 18) ниту една од 79-те страници нема текст. Годишната сметка за 2024 (189 страници) е скенирана без текст на ниту една страница.',
          en: 'The 2025 annual account is split into 18 files; of four read (1, 2, 9 and 18) none of the 79 pages has any text. The 2024 annual account (189 pages) is a scan with no text on any page.' } },
        // 3
        { id: 3, station: 'budzet', kind: 'gap', source: browser, href: U.budget, what: {
          mk: 'Извештај за третиот квартал од 2026 (образци К1, К2, К3) не е на страницата „Буџет“ ниту на „Квартални извештаи“. За првиот квартал има образци на „Буџет“, а за вториот на двете страници (датирани 29.7.2026). Образец К3 за првиот квартал е и на страницата „Годишни сметки“.',
          en: 'A report for the third quarter of 2026 (forms K1, K2, K3) is not on the “Budget” page or on “Quarterly reports”. The first quarter’s forms are on “Budget” and the second quarter’s on both pages (dated 29 Jul 2026). Form K3 of the first quarter is also on the “Annual accounts” page.' } },
        // 4
        { id: 4, station: 'budzet', kind: 'record', source: portal, href: U.portal, what: {
          mk: 'На националниот портал за јавни набавки има 208 договори на Општина Аеродром од 7.2.2023 до 4.12.2026, вкупно околу 2.591 милион денари (2023: 53, 2024: 52, 2025: 56, 2026: 47). Вредноста на договорот не е исто што и исплатено. Порталот означува 2 од нив, вредни околу 662 милиони денари, како раскинати (проверено на 24.12.2026); и тие се во збирот.',
          en: 'The national procurement portal lists 208 contracts of the Municipality of Aerodrom from 7 Feb 2023 to 4 Dec 2026, about 2,591 million denars in all (2023: 53, 2024: 52, 2025: 56, 2026: 47). A contract’s value is not what was paid. The portal marks 2 of them, worth about 662 million denars, as terminated (checked on 24 Dec 2026); they are included in the total.' } },
        // 5
        { id: 5, station: 'budzet', kind: 'record', source: { mk: 'e-nabavki.gov.mk, запис за договорот, и Призма (prizma.mk), 24.12.2026', en: 'e-nabavki.gov.mk, the contract’s record, and Prizma (prizma.mk), 24 Dec 2026' }, href: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/dossie-acpp/2f9428ee-36bf-4100-8b75-668c1230c9b1', what: {
          mk: 'Најголемиот договор на порталот (бр. 21858/2023, од 25.3.2024) е „Реализација на проект Смарт Аеродром“: околу 656 милиони денари, една четвртина од вредноста на сите 208. Во записот за договорот на порталот пишува „Раскинат на 03.06.2024“, а целиот износ и натаму стои во списокот на склучени договори. Призма (БИРН) на 14.1.2025 објави дека општината еднострано го раскинала договорот затоа што партнерот не доставил банкарска гаранција, и дека тоа не било јавно објавено. Самата одлука за раскинување не сме ја виделе. Пребарувањето на сајтот на општината за „смарт“ не најде ниту една страница или вест, но сегашниот сајт има вести дури од 30.1.2026. Меѓу датотеките на сајтот има и „Склучени договори за јавно-приватно партнерство и концесии“ (септември 2026), која не е отворена.',
          en: 'The largest contract on the portal (no. 21858/2023, of 25 Mar 2024) is “Realisation of the Smart Aerodrom project”: about 656 million denars, a quarter of the value of all 208. The contract’s record on the portal says “Terminated on 03.06.2024”, and the full amount still stands in the list of concluded contracts. On 14 Jan 2025 Prizma (BIRN) reported that the municipality had ended the contract on its own side because the partner had not provided a bank guarantee, and that this had not been announced publicly. We have not seen that decision. A search of the municipality’s site for “smart” found no page or news item, but the present site holds news only from 30 Jan 2026. The site’s files include “Concluded public-private partnership and concession contracts” (September 2026), which was not opened.' } },
        // 6
        { id: 6, station: 'budzet', kind: 'gap', source: pdf, href: U.budget, what: {
          mk: 'Табелите од буџетот за 2026 (биланс на приходи 3 страници, расходи 5, посебен дел 19) и посебниот дел на првата измена (35 страници) имаат текст само со латинични кодови од стар фонт: ниту една од тие 62 страници не се пребарува со кирилица. Од предлогот за втората измена (43 страници) 6 се читливи. Excel-табели на билансите на приходи и расходи има за првата измена (предлог и усвоена); тие содржат само шифри на сметки и износи, без имиња на ставките, па пребарување по збор не наоѓа ништо (прочитани 19.12.2026). Excel-датотеката за предлогот на втората измена не е отворена. За самиот буџет за 2026 на страницата нема Excel-табела. Образложението на буџетот (19 страници) е читливо. На екранот таква страница може да изгледа како кирилица, но текстот запишан во датотеката, што го користат пребарувањето и читачите на екран, се латинични кодови од стар фонт.',
          en: 'The tables of the 2026 budget (revenue balance 3 pages, expenditure 5, special part 19) and the special part of the first revision (35 pages) hold text only as Latin codes from an old font: none of those 62 pages can be searched in Cyrillic. Of the proposal for the second revision (43 pages), 6 can. The page has Excel tables of the revenue and expenditure balances for the first revision (proposal and adopted); they hold only account codes and amounts, with no names of items, so a search for a word finds nothing (read 19 Dec 2026). The Excel file for the proposal for the second revision was not opened. For the 2026 budget itself the page has no Excel table. The explanation of the budget (19 pages) is readable. On screen such a page may show Cyrillic; the text stored in the file, which search and screen readers use, is Latin codes from an old font.' } },
        // 7
        { id: 7, station: 'sovet', kind: 'record', source: { mk: 'документите преземени од сајтот и бројани, 28.12.2026', en: 'documents downloaded from the site and counted, 28 Dec 2026' }, href: U.councilActs, what: {
          mk: 'Статутот и Деловникот на Советот се објавени како Word-датотеки што може да се пребараат. На сајтот има две верзии на Статутот. Онаа на страницата „Акти на Советот“ е пречистен текст објавен во 20/2012 со вметнати измени 21/14, 23/14, 04/19 и 01/21, исто како што Статутот го наведува Службениот гласник бр. 20 од 26.11.2026. Онаа на страницата „Листа на информации од јавен карактер“ ги наведува само 20/2012, 21/2014 и 23/2014, а во името на датотеката стои „последна измена од 10/2014“. Ниедна од двете страници не кажува дека постои друга верзија.',
          en: 'The Statute and the Council’s Rules of Procedure are published as Word files that can be searched. The site has two versions of the Statute. The one on the “Council acts” page is the consolidated text published in 20/2012 with amendments 21/14, 23/14, 04/19 and 01/21 inserted, the same numbers with which Official gazette no. 20 of 26 Nov 2026 cites the Statute. The one on the “List of public information” page names only 20/2012, 21/2014 and 23/2014, and its file name says “last amended 10/2014”. Neither page says that another version exists.' } },
      ],
    },
    {
      id: 'council', title: { mk: 'Совет и право да знаете', en: 'Council and the right to know' }, items: [
        // 8
        { id: 8, station: 'sovet', kind: 'gap', source: news, href: U.sessionNotice, what: {
          mk: 'Од 13 покани за редовни седници објавени како вести во 2026 (5. до 19. седница, без вонредните), 10 се објавени помалку од 7 дена порано, а две се објавени по седницата (5. седница: 30.1., објавена 26.2.; 6. седница: 25.2., објавена 26.2.). Само три се на 7 дена: 10., 11. и 14. седница.',
          en: 'Of 13 invitations to ordinary sessions published as news in 2026 (the 5th to the 19th session, extraordinary ones left out), 10 were published less than 7 days ahead, and two after the session (5th session: 30 Jan, posted 26 Feb; 6th: 25 Feb, posted 26 Feb). Only three were 7 days ahead: the 10th, 11th and 14th.' } },
        // 9
        { id: 9, station: 'prashaj', kind: 'gap', source: page, href: U.infoList, what: {
          mk: 'На „Листа на информации од јавен карактер“, 35 од 90 линкови не водат никаде: кога ќе ги притиснете, не се отвора ништо. Меѓу нив се сите осум плана за јавни набавки (2023 и 2024 со измените), „Седници на Совет“, извештаите за пристап до информации и „Годишен план за 2025“.',
          en: 'On the “List of information of a public character”, 35 of 90 links lead nowhere: when you press them, nothing opens. Among them are all eight public-procurement plans (2023 and 2024 with their amendments), “Council sessions”, the reports on access to information and the “Annual plan for 2025”.' } },
      ],
    },
    {
      id: 'websites', title: { mk: 'Веб-страницата', en: 'The website' }, items: [
        // 10
        { id: 10, station: 'izvestaj', kind: 'gap', source: auto, href: U.home, what: {
          mk: 'Ниту една од пет тестирани страници не ги поминува автоматските правила за пристапност: сите имаат „сериозни“ грешки (премал контраст на боите, линкови без име), а две и „критична“ (aria-required-children). На почетната: 41 место со премал контраст и 48 линкови без име (проверено на 28.12.2026).',
          en: 'None of five pages tested passes the automatic accessibility rules: all have “serious” failures (too little colour contrast, links without a name) and two also a “critical” one (aria-required-children). On the home page: 41 places with too little contrast and 48 links without a name (checked on 28 Dec 2026).' } },
        // 12
        { id: 12, station: 'izvestaj', kind: 'gap', source: page, href: U.privacy, what: {
          mk: 'Единствената страница „Privacy Policy“ е непроменет текст од WordPress („Suggested text“, „Our website address is: http://municipality.local“), на англиски. Контакт-формуларот бара име и е-пошта.',
          en: 'The only “Privacy Policy” page is unchanged WordPress template text (“Suggested text”, “Our website address is: http://municipality.local”), in English. The contact form asks for a name and an e-mail address.' } },
        // 13
        { id: 13, station: 'izvestaj', kind: 'gap', source: browser, href: U.home, what: {
          mk: 'Сајтот прикажува банер за колачиња со избор „Се согласувам / Не се согласувам“, но при прва посета, пред каков било избор, насловната бара податоци од два надворешни сајта за статистика: stats.wp.com и static.cloudflareinsights.com (при проверката овие барања беа блокирани). Контакт-страницата бара и maps.google.com.',
          en: 'The site shows a cookie banner with a choice (“I agree / I do not agree”), but on a first visit, before any choice, the home page asks two outside statistics services for data: stats.wp.com and static.cloudflareinsights.com (these requests were blocked during the check). The contact page also asks maps.google.com.' } },
        // 14
        { id: 14, station: 'izvestaj', kind: 'gap', source: page, href: U.history, what: {
          mk: '11 зборови на 14 страници на сајтот мешаат латински и кирилични букви (на пример „грaдоначалници“, „Годишнa сметкa“, „Решениe“); тоа ги крие од пребарување.',
          en: '11 words on 14 pages of the site mix Latin and Cyrillic letters (for example “грaдоначалници”, “Годишнa сметкa”, “Решениe”); this hides them from search.' } },
        // 15
        { id: 15, station: 'izvestaj', kind: 'gap', source: page, href: U.contacts, what: {
          mk: 'Страницата „Контакт-информации“ ги дава адресите на Одделението за инспекциски работи (инспекција за животна средина) и на „Даноци, такси и други сопствени приходи“ на бесплатна приватна пошта (yahoo.com), а не на општинскиот домен.',
          en: 'The “Contact information” page gives the addresses of the inspection unit (environment inspection) and of the unit “Taxes, fees and other own revenue” on a free private mailbox (yahoo.com), not on the municipality’s domain.' } },
        // 16
        { id: 16, station: 'prashaj', kind: 'gap', source: page, href: U.eServices, what: {
          mk: 'Страницата „е-услуги“ вели дека општината „во моментов работи на имплементација“ на електронски услуги и дека „наскоро“ листата ќе биде достапна преку банер. Страницата е последен пат изменета на 24.4.2026, пред над шест месеци.',
          en: 'The “e-services” page says the municipality is “currently implementing” electronic services and that the list will “soon” be reachable through a banner. The page was last changed on 24 Apr 2026, over six months ago.' } },
      ],
    },
    {
      // added 19 Dec 2026 by check ACC-06 (keyboard); at the end, so that no earlier finding changes its number. NOT reviewed by a person.
      id: 'keyboard', title: { mk: 'Тастатура', en: 'Keyboard' }, items: [
        // 17
        { id: 17, station: 'izvestaj', kind: 'mistake', source: { mk: "пробано само со тастатура, по скрипта во прелистувач, 19.12.2026", en: "tried with the keyboard alone, by a script in a browser, 19 Dec 2026" }, href: "https://aerodrom.gov.mk/", what: {
          mk: "Пробано само со тастатура на 19.12.2026. Менито: на копчето „Мени“ не се гледа дека е избрано; со Enter менито се отвора, но копчето Tab ги прескокнува неговите линкови, а ни стрелките не водат до нив. Пребарувањето: прозорецот се отвора, но изборот останува на невидливо копче за затворање и до полето за пребарување не се стигнува; со Escape прозорецот се затвора. Известувањето за колачиња: до копчето се стигнува по 104 притискања на Tab и не се гледа дека е избрано. Отворањето документ и пополнувањето на формуларот за контакт успеаја (ништо не е испратено).",
          en: "Tried with the keyboard alone on 19 December 2026. Menu: nothing shows that the “Menu” button is chosen; Enter opens the menu, but Tab passes over its links and the arrow keys do not reach them. Search: the window opens, but the focus stays on an invisible close button and the search field is never reached; Escape closes the window. Cookie notice: its button is reached after 104 presses of Tab and shows no focus. Opening a document and filling in the contact form worked (nothing was sent)." } },
      ],
    },
    {
      // added 19 Dec 2026 by checks ACC-01, ACC-02 and ACC-05; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'barriers', title: { mk: 'Пречки за пристапност', en: 'Accessibility barriers' }, items: [
        // 18
        { id: 18, station: 'izvestaj', kind: 'gap', source: { mk: "пребарување на сајтот, по скрипта, 19.12.2026", en: "a search of the site, by a script, 19 Dec 2026" }, href: "https://aerodrom.gov.mk/", what: { mk: "На 19.12.2026 ги прегледавме линковите на насловната и пребаравме низ сајтот за „пристапност“, „pristapnost“ и „accessibility“, а го прегледавме и списокот на страници. Не најдовме изјава за пристапност. Законот за пристапност бара секоја општина да објави изјава за пристапност: што на сајтот не е пристапно, зошто, каква замена има и каде да се пријави пречка.", en: "On 19 December 2026 we looked through the links on the home page and searched the site for “пристапност”, “pristapnost” and “accessibility”, and looked through its page list. We found no accessibility statement. The accessibility law requires every municipality to publish an accessibility statement: what on the site is not accessible, why, what alternative there is, and where to report a barrier." } },
        // 19
        { id: 19, station: 'izvestaj', kind: 'mistake', source: { mk: "проверено во прелистувач, по скрипта, 19.12.2026", en: "checked in a browser, by a script, 19 Dec 2026" }, href: "https://aerodrom.gov.mk/", what: { mk: "Грбот на насловната, што е и линк кон неа, има празен опис, па линкот нема име. Читачот на екран не може да каже каде води. Проверено на 19.12.2026.", en: "The crest on the home page, which is a link to the home page itself, has an empty description, so the link has no name. A screen reader cannot say where it leads. Checked on 19 December 2026." } },
      ],
    },
    {
      // added 22 Dec 2026 from the shared question list; at the end, so that no earlier finding changes its number. NOT reviewed.
      id: 'checklist', title: { mk: 'Прашања од заедничкиот список', en: 'Questions from the shared list' }, items: [
        // 33
        { id: 33, station: "vesti", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://aerodrom.gov.mk/municipality-documents/", what: {
          mk: "Првиот ребаланс на буџетот за 2026 година е на страницата со документи како датотеки од јули 2026, но објава со свој наслов за него не најдовме. Во 192-те објави од 30.1. до 21.12.2026 се спомнува само во најавите на седниците од 3.7. и 5.11.2026.",
          en: "The first revision of the 2026 budget is on the documents page as files from July 2026, but no post under its own headline was found. In the 192 posts from 30 January to 21 December 2026 it comes up only in the announcements of the sessions, posted on 3 July and 5 November 2026." } },
        // 34
        { id: 34, station: "izvestaj", kind: "gap", source: { mk: "проверено на сајтовите на училиштата, 28.12.2026", en: "checked on the schools’ websites, 28 Dec 2026" }, href: "https://ooublazekoneski.edu.mk/", what: {
          mk: "Од девет адреси на сајтови на училишта во Аеродром, контакт за заштитено пријавување најдовме на еден („Димитар Влахов“). На пет не најдовме („Блаже Конески“, „Димитар Македонски“, „Браќа Миладиновци“, „Александар Македонски“ и „Ѓорѓија Пулевски“). Другите три адреси, што ги дава општината на својот сајт (за „Владо Тасевски“, „Гоце Делчев“ и „Љубен Лапе“), не постојат. Проверено на 28.12.2026.",
          en: "Of nine addresses of school sites in Aerodrom, a contact for protected reporting was found on one (Dimitar Vlahov). On five none was found (Blaže Koneski, Dimitar Makedonski, Brakja Miladinovci, Aleksandar Makedonski and Gjorgjija Pulevski). The other three addresses, which the municipality gives on its own site (for Vlado Tasevski, Goce Delčev and Ljuben Lape), do not exist. Checked on 28 December 2026." } },
        // 35
        { id: 35, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 28.12.2026", en: "checked on the page, 28 Dec 2026" }, href: "https://aerodrom.gov.mk/kontakt/", what: {
          mk: "Преку формуларот за контакт може да се прати порака на една од темите „Урбанизам“, „Образование“, „Животна средина“, „Инфраструктура“ или „Друго“, но објавени прашања и одговори не најдовме. Проверено на 28.12.2026.",
          en: "The contact form lets a reader send a message under Urbanism, Education, Environment, Infrastructure or Other, but no published questions and answers were found. Checked on 28 December 2026." } },
        // 36
        { id: 36, station: "prashaj", kind: "gap", source: { mk: "проверено на страницата, 22.12.2026", en: "checked on the page, 22 Dec 2026" }, href: "https://aerodrom.gov.mk/municipality-documents/", what: {
          mk: "Обрасците за барања се датотеки на страницата со документи, а страницата „Е-услуги“ сè уште најавува дека услугите ќе бидат достапни. Дали барање мора да се донесе лично не е проверено.",
          en: "Request forms are files on the documents page, and the “E-services” page still says the services are coming. Whether a request must be brought in person was not checked." } },
        // 37
        { id: 37, station: "popravi", kind: "gap", source: { mk: "проверено во прелистувач, 23.12.2026", en: "checked in a browser, 23 Dec 2026" }, href: "https://tawk.to/opstinaaerodrom", what: {
          mk: "Проблем се пријавува преку сликата „Пријави проблем!“ на насловната. Таа води до страница за разговор на надворешен сервис (tawk.to), чие копче е на англиски: „Message Me“. До копчето не се бара сметка; порака не испративме. Пријавените проблеми и нивниот исход не се прикажуваат таму. Проверено на 23.12.2026.",
          en: "A problem is reported through the picture “Report a problem!” on the home page. It leads to a chat page on an outside service (tawk.to), whose button is in English: “Message Me”. No account is asked for up to the button; we sent no message. Reported problems and their outcome are not shown there. Checked on 23 December 2026." } },
        // 38
        { id: 38, station: "izvestaj", kind: "mistake", source: { mk: "проверка на линковите, двапати, 22.12.2026", en: "a test of the links, twice, 22 Dec 2026" }, href: "https://aerodrom.gov.mk/", what: {
          mk: "Сликата „Материјали за седниците на Советот“ и линкот во менито водат до адреса што бара најава: одговорот е 401, „потребна е најава“. Пробано двапати на 22.12.2026.",
          en: "The picture “Materials for the Council’s sessions” and the menu link lead to an address that asks for a sign-in: the answer is 401, “sign-in required”. Tried twice on 22 December 2026." } },
        // 39
        { id: 39, station: "izvestaj", kind: "gap", source: { mk: "проверено во прелистувач, по скрипта, 22.12.2026", en: "checked in a browser, by a script, 22 Dec 2026" }, href: "https://aerodrom.gov.mk/", what: {
          mk: "На насловната страница не го најдовме бројот 112 за итни случаи, ни во текстот ни на сликите. Проверено во прелистувач на 22.12.2026.",
          en: "The emergency number 112 was not found on the home page, in the text or in the pictures. Checked in a browser on 22 December 2026." } },
        // 40
        { id: 40, station: "sovet", kind: "mistake", source: { mk: "прочитана датотека, 22.12.2026", en: "the file was read, 22 Dec 2026" }, href: "https://aerodrom.gov.mk/wp-content/uploads/2026/10/СЛУЖБЕН-ГЛАСНИК-БР.17-2026-.doc", what: {
          mk: "Од десетте службени гласници за 2026 што се отворени како Word-датотеки (бр. 10, 11, 12, 14 и од 16 до 21), сите имаат текст што се пребарува. Во бр. 17 (21.10.2026) и бр. 18 (28.10.2026) тоа се само корицата и содржината: самата објава е вметната како објект без текст.",
          en: "Ten official gazettes of 2026 were opened as Word files (nos. 10, 11, 12, 14 and 16 to 21), and all have searchable text. In no. 17 (21 October 2026) and no. 18 (28 October 2026) that is only the cover and the contents: the notice itself is inserted as an object with no text." } },
      ],
    },
  ],
  walk: [], leftOut: [], ideas: [],
  withdrawn: [11], // both pages show pictures: maps, an organisation chart and floor plans (28 Dec 2026)
}
