import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Повеќето службени гласници од 2026 не се пребаруваат', en: 'Most of the 2026 official gazettes cannot be searched' },
    why: { mk: 'Службениот гласник е местото каде одлуките стануваат важечки. Во 12 од 19 броја може да се пребара само насловот на првата страница, а некои броеви имаат стотици страници: одлука не може да се најде со збор, да се копира или да ја прочита читач на екран. Три броја се пребарливи на сите страници, значи може и поинаку.', en: 'The official gazette is where decisions take effect. In 12 of the 19 issues only the title on the first page can be searched, and some issues run to hundreds of pages: a decision cannot be found by a word, copied or read by a screen reader. Three issues can be searched on every page, so it can be done differently.' },
    who: { mk: 'Секој што сака да знае што е одлучено, особено слепите и слабовидите.', en: 'Everyone who wants to know what was decided, blind and low-vision residents above all.' },
  },
  2: {
    headline: { mk: 'Буџетот за 2026 не се пребарува на кирилица', en: 'The 2026 budget cannot be searched in Cyrillic' },
    why: { mk: 'Жител што го пребарува буџетот на македонски не наоѓа ништо: во текстот запишан во датотеката нема „приходи“, туку „PRIHODI“, а на местото на буквата Ч стои знакот „^“. Читач на екран за македонски не го чита правилно. Табелите во Excel помагаат на оној што знае да ги користи.', en: 'A resident who searches the budget in Macedonian finds nothing: the text stored in the file has no word for revenue, only “PRIHODI”, and the sign “^” stands where the letter Č belongs. A Macedonian screen reader cannot read it properly. The Excel tables help those who can use them.' },
    who: { mk: 'Секој што сака да знае каде одат парите.', en: 'Anyone who wants to know where the money goes.' },
  },
  3: {
    headline: { mk: 'Годишниот извештај за 2025 не се пребарува', en: 'The 2025 annual report cannot be searched' },
    why: { mk: 'Во него пишува како е потрошен буџетот во 2025. На 25-те страници нема текст освен заглавието: износ не може да се пронајде или копира, а читач на екран не добива ништо од содржината.', en: 'It says how the 2025 budget was spent. Its 25 pages carry no text apart from the header: an amount cannot be found or copied, and a screen reader gets none of the content.' },
    who: { mk: 'Даночните обврзници, новинарите, советниците и слепите и слабовидите.', en: 'Taxpayers, journalists, councillors, and blind and low-vision residents.' },
  },
  60: {
    headline: { mk: '„Пријави корупција“ води само до лица во општината', en: '“Report corruption” leads only to people at the municipality' },
    why: { mk: 'Кој сака да пријави неправилност во општината, на оваа страница наоѓа само лица што работат во неа. Не е наведено ниту едно тело надвор од неа на кое може да се обрати.', en: 'Someone who wants to report wrongdoing at the municipality finds on this page only people who work there. No body outside it is named to turn to.' },
    who: { mk: 'Жителите и вработените што сакаат да пријават неправилност.', en: 'Residents and staff who want to report wrongdoing.' },
  },
  // Piece 1c (16 Dec 2026): drafted by an unattended run, NOT approved; listed in docs/unattended/QUESTIONS.md
  5: {
    headline: { mk: 'Листата на информации е од 2019 и се чита со погрешни букви', en: 'The list of public information is from 2019 and is read with wrong letters' },
    why: { mk: 'Листата кажува до кои информации жителот има право да побара пристап. Онаа на сајтот е усвоена во јануари 2019, скенирана е, а текстот во неа е со погрешни букви, па не може да се пребара. Законот бара листата редовно да се ажурира.', en: 'The list says which information a resident may ask to see. The one on the site was adopted in January 2019, is a scan, and its text has the wrong letters, so it cannot be searched. The law asks for the list to be kept up to date.' },
    who: { mk: 'Секој што сака да побара информација од општината.', en: 'Anyone who wants to ask the municipality for information.' },
  },
  15: {
    headline: { mk: 'Три банери на насловната не водат до страница', en: 'Three banners on the home page do not reach a page' },
    why: { mk: 'Банерите на насловната се главниот пат до услугите и анкетите. Три од нив не отвораат страница: една адреса не постои, анкетата завршува на „датотеката не постои“, а кај еден прелистувачот предупредува за безбедносен сертификат.', en: 'The banners on the home page are the main way to services and surveys. Three of them do not open a page: one address does not exist, a survey ends at “the file does not exist”, and on one the browser warns about a security certificate.' },
    who: { mk: 'Сите што ја користат насловната за да стигнат до услуга или анкета.', en: 'Everyone who uses the home page to reach a service or a survey.' },
  },
  16: {
    headline: { mk: '„Моја картичка“ води до адреса без сајт', en: '“My card” leads to an address with no website' },
    why: { mk: 'Банерот „Моја картичка“ и линкот на страницата „Услуги“ водат до mojkarpos.mk, адреса без сајт. Жител што сака да се информира за картичката не стигнува до ништо, а општинските вести од 2019 ја претставуваат со таа адреса.', en: 'The “My card” banner and the link on the Services page lead to mojkarpos.mk, an address with no website. A resident who wants to learn about the card reaches nothing, while the municipality’s 2019 news posts present it with that address.' },
    who: { mk: 'Жителите што сакаат да ја користат картичката.', en: 'Residents who want to use the card.' },
  },
  18: {
    headline: { mk: 'Линкот „Пријави проблем“ не одговара', en: 'The “Report a problem” link did not answer' },
    why: { mk: 'Од страницата „Услуги“, линкот „Пријави проблем“ не одговори ни автоматски ни рачно во прелистувач, а адресата зад „Пријави.мк“ не се разреши. Проверено е двапати, рано наутро на 29.11 и ноќе на 24.12.2026. На истата страница има и линк до апликацијата „мЗаедница“, во која Карпош е наведен меѓу општините; дали преку неа може да се пријави проблем не е проверено.', en: 'From the Services page, the “Report a problem” link did not answer, by program or by hand in a browser, and the address behind “Prijavi.mk” did not resolve. It was tried twice, early in the morning on 29 Nov and at night on 24 Dec 2026. The same page also links to the mZaednica app, which lists Karpoš among its municipalities; whether a problem can be reported through it was not checked.' },
    who: { mk: 'Жителите што сакаат да пријават проблем во својот крај.', en: 'Residents who want to report a problem in their area.' },
  },
  24: {
    headline: { mk: 'Линкот за е-пошта на едно службено лице не отвора порака', en: 'One officer’s e-mail link does not start a message' },
    why: { mk: 'Службеното лице за информации е прво место каде жителот поднесува барање. Адресата на е-пошта на едно од трите лица е поставена како веб-адреса („http://…“), па со клик не се отвора порака. Другите две лица остануваат достапни.', en: 'The information officer is the first place a resident sends a request. The e-mail address of one of the three officers is set up as a web address (“http://…”), so clicking it does not start a message. The other two officers remain reachable.' },
    who: { mk: 'Жителите што сакаат да побараат информација од општината.', en: 'Residents who want to ask the municipality for information.' },
  },
  34: {
    headline: { mk: 'Веста за буџетот пишува дека збирот се намалува, а тој расте', en: 'The budget news post says the total goes down, but it rises' },
    why: { mk: 'Веста од 6.11.2026 за третата измена на буџетот пишува дека вкупниот износ донекаде се намалува. Износите во самата вест и во Службен гласник 19/2026 растат за 332.685 денари. Жител што ја чита само веста добива погрешна слика за буџетот.', en: 'The news post of 6 Nov 2026 on the third budget revision says the total goes down somewhat. The amounts in the post itself and in Official Gazette 19/2026 rise by 332,685 denars. A resident who reads only the post gets a wrong picture of the budget.' },
    who: { mk: 'Секој што од веста сака да дознае каде одат парите.', en: 'Anyone who wants to learn from the post where the money goes.' },
  },
  36: {
    headline: { mk: 'Веста за кварталниот извештај го наведува погрешниот период', en: 'The quarterly report post gives the wrong period' },
    why: { mk: 'Веста од 22.10.2026 наведува 1.377.715.599 денари како планирани приходи и 548.496.348 денари како нивна реализација „за вториот квартал“. Во извештајот во Службен гласник 18/2026 тоа се планот и реализацијата на приходите од 1.1 до 30.9.2026. Жител што ја чита само веста погрешно го сфаќа периодот.', en: 'The post of 22 Oct 2026 gives 1,377,715,599 denars as planned income and 548,496,348 denars as its realisation “for the second quarter”. In the report printed in Official Gazette 18/2026 these are the plan and the realisation of income from 1 Jan to 30 Sep 2026. A resident who reads only the post misreads the period.' },
    who: { mk: 'Секој што од веста сака да дознае како се трошат парите.', en: 'Anyone who wants to learn from the post how the money is spent.' },
  },
  43: {
    headline: { mk: 'На страницата за пријавување на едно училиште стои образец наместо лице', en: 'A school’s reporting page has a template where the person should be' },
    why: { mk: 'Жител што сака да пријави неправилност во ООУ „Војдан Чернодрински“ на страницата за заштитено внатрешно пријавување наоѓа „Име Презиме“, телефон 070 000 000 и е-пошта primer@gmail.com. Тоа не е вистински контакт, па овластеното лице не може да се побара директно, иако страницата наведува дека пријава може да се поднесе писмено, лично или по пошта.', en: 'A person who wants to report wrongdoing at the “Vojdan Černodrinski” primary school finds on the protected reporting page “Name Surname”, telephone 070 000 000 and the e-mail primer@gmail.com. That is not a real contact, so the appointed person cannot be reached directly, although the page says a report may be made in writing, in person or by post.' },
    who: { mk: 'Вработените и родителите во тоа училиште.', en: 'Staff and parents at that school.' },
  },
  44: {
    headline: { mk: 'На девет од десет училишта нема контакт за заштитено пријавување', en: 'Nine of ten schools show no contact for protected reporting' },
    why: { mk: 'Од десетте основни училишта, контакт на лицето за заштитено внатрешно пријавување најдовме само на едно. На другите девет не го најдовме. Вработен или родител што сака да пријави неправилност во таму не знае кому да се обрати.', en: 'Of the ten primary schools, a contact for the person for protected internal reporting was found at one only. It was not found at the other nine. An employee or parent who wants to report wrongdoing there does not know whom to turn to.' },
    who: { mk: 'Вработените и родителите во основните училишта.', en: 'Staff and parents at the primary schools.' },
  },
  45: {
    headline: { mk: 'На седум од десет училишта не најдовме листа на информации', en: 'At seven of ten schools no list of public information was found' },
    why: { mk: 'Листата кажува кои информации ги има училиштето и што жителот може да побара. На сајтовите на три од десетте основни училишта има таква страница, а на седум не најдовме. Законот за слободен пристап до информации од јавен карактер (чл. 9) ја бара листата, но дозволува да стои и на огласна табла.', en: 'The list says which information the school holds and what a resident may ask for. Three of the ten primary schools have such a page on their websites; at seven we found none. The Law on Free Access to Public Information (Art. 9) asks for the list, but allows it on a notice board too.' },
    who: { mk: 'Родителите и секој што сака да побара информација од училиште.', en: 'Parents and anyone who wants to ask a school for information.' },
  },
  46: {
    headline: { mk: 'На шест од десет училишта не најдовме службено лице за информации', en: 'At six of ten schools no information officer was found' },
    why: { mk: 'Службеното лице за информации е лицето до кое се поднесува барање за пристап. Лице со телефон и е-пошта најдовме на три училишта, само име на едно, а на шест не најдовме лице. Таму жителот не знае кому да му го испрати барањето.', en: 'The information officer is the person a request for access goes to. An officer with telephone and e-mail was found at three schools, a name only at one, and no officer at six. There a resident does not know whom to send a request to.' },
    who: { mk: 'Родителите и секој што сака да побара информација од училиште.', en: 'Parents and anyone who wants to ask a school for information.' },
  },
  49: {
    headline: { mk: 'Девет од десетте основни училишта немаат објавен финансиски план', en: 'Nine of the ten primary schools have no published financial plan' },
    why: { mk: 'Од десетте основни училишта, финансиски план најдовме само на едно, и тоа предлог за 2027. Некои документи пишуваат дека план постои, а на страницата на едно училиште пишува дека нема објавени годишни буџети. Родител не може да види колку пари се планирани за училиштето на неговото дете.', en: 'Of the ten primary schools, a financial plan was found at one only, and it is a proposal for 2027. Some documents say a plan exists, and one school’s page says no annual budget is published. A parent cannot see how much money is planned for their child’s school.' },
    who: { mk: 'Родителите и даночните обврзници.', en: 'Parents and taxpayers.' },
  },
  58: {
    headline: { mk: 'Завршните сметки на две училишта се скенирани без текст', en: 'Two schools’ final accounts are scans with no text' },
    why: { mk: 'Најновите завршни сметки на ООУ „Братство“ (за 2024 и 2025) и на ООУ „Јан Амос Коменски“ се скенирани без текст. Ниту еден износ не може да се пребара или копира, а читач на екран не добива ништо, па жителот не може да види како се потрошени парите.', en: 'The newest final accounts of the “Bratstvo” (2024 and 2025) and “Jan Amos Komenski” primary schools are scans with no text. No amount can be searched or copied and a screen reader gets nothing, so a resident cannot see how the money was spent.' },
    who: { mk: 'Родителите, даночните обврзници и слепите и слабовидите.', en: 'Parents, taxpayers, and blind and low-vision residents.' },
  },
}
