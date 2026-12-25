import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Šuto Orizari finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 18 Dec 2026 for the important findings.
 * NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  6: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно. Раскинатиот договор е вброен, па збирот е поголем од она што навистина е договорено.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened. The terminated contract is counted, so the total is larger than what is really under contract.'),
  9: l('Ова не влегува во содржината што ја објавува општината и не значи дека другите страници се погрешни. Кога и како останале страниците не е познато.', 'This is not part of what the municipality publishes, and does not mean the other pages are wrong. When and how the pages were left there is not known.'),
  12: l('Ова не значи дека сајтот е нападнат или дека нечии податоци протекле; значи дека овие поставки не се испраќаат. Ништо не е пробано за да се влезе во сајтот.', 'This does not mean the site was attacked or that anyone’s data leaked; it means these settings are not sent. Nothing was tried to get into the site.'),
  // added 20 December 2026, not reviewed by a person
  17: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  18: l('Ова не значи дека изјавата никогаш не постоела или дека некој веќе го прекршил законот; значи дека не ја најдовме на 19.12.2026. За сајтови што веќе постојат, законот важи од 1 јануари 2027.', 'This does not mean a statement never existed or that anyone has already broken the law; it means we did not find one on 19 Dec 2026. For websites that already exist, the law applies from 1 January 2027.'),
  1: l('Ова не значи дека бројките се погрешни или дека буџетот не е донесен; значи дека текстот во датотеките не се пребарува со кирилица. Прочитани се три датотеки; други не се отворени.', 'This does not mean the figures are wrong or that the budget was not adopted; it means the text in the files cannot be searched in Cyrillic. Three files were read; others were not opened.'),
  2: l('Ова не значи дека сметката не е составена или предадена; значи дека објавената датотека не се пребарува со кирилица.', 'This does not mean the account was not drawn up or filed; it means the published file cannot be searched in Cyrillic.'),
  3: l('Ова не значи дека гласникот не е објавен; значи дека во две прочитани изданија речиси половина од страниците се слики. Другите изданија не се читани.', 'This does not mean the gazette was not published; it means that in two issues read almost half the pages are pictures. The other issues were not read.'),
  4: l('Ова не значи дека Статутот не е донесен; значи дека објавената датотека е скенирана без текст.', 'This does not mean the Statute was not adopted; it means the published file is a scan with no text.'),
  5: l('Ова не значи дека извештаите не се изработени; ги читавме само двата, и тоа програмски.', 'This does not mean the reports were not made; we read only two, and only by program.'),
  7: l('Ова е проверка со проценка и не значи дека сајтот не може да се користи; значи дека дел од содржината е недостапна за читач на екран.', 'This is a judgement check and does not mean the site cannot be used; it means part of the content is not available to a screen reader.'),
  8: l('Ова е автоматска проверка на една страница; не значи дека страницата не може да се користи.', 'This is an automatic check of one page; it does not mean the page cannot be used.'),
  10: l('Ова не значи дека општината не е обврзана на други јазици; не го читавме Статутот. Значи само дека англиската страница е празна.', 'This does not mean the municipality has no duty to offer other languages; we did not read the Statute. It means only that the English page is empty.'),
  11: l('Ова не значи дека податоци биле видени од трети лица; значи дека врската не е заштитена кога се користи http://.', 'This does not mean data was seen by third parties; it means the connection is not protected when http:// is used.'),
  13: l('Ова не значи дека сајтот не се отвора; значи само дека насловната, со слики, пренесува повеќе од 3 MB на овој компјутер. Бројот зависи од мрежата.', 'This does not mean the site does not open; it means only that the home page, with pictures, transfers more than 3 MB on this computer. The figure depends on the network.'),
  14: l('Ова не значи дека се собрани лични податоци; значи дека барањата до Facebook се случуваат пред избор.', 'This does not mean personal data was collected; it means the requests to Facebook happen before any choice.'),
  15: l('Ова не значи дека лицата не ги користат за службена работа; само дека адресата не е на доменот на општината.', 'This does not mean the people do not use them for official work; only that the address is not on the municipality’s domain.'),
  16: l('Ова не значи дека седниците се одржуваат без дневен ред; значи дека не најдовме страница што ги собира.', 'This does not mean sessions are held without an agenda; it means we found no page that collects them.'),
  29: l("Ова не значи дека општината нема вакви податоци; значи дека не ги најдовме објавени во облик што може да се обработува.", "This does not mean the municipality has no such data; it means we did not find it published in a form that can be processed."),
  30: l("Ова не значи дека е прекршен рок: седумте дена за објава на сајтот се наше мерило. Огласната табла не е гледана.", "This does not mean a deadline was broken: seven days for the website is our own standard. The notice board was not looked at."),
  31: l("Ова не значи дека советниците не може да се најдат; значи дека на сајтот нема службена адреса за секого.", "This does not mean councillors cannot be reached; it means the site has no official address for each of them."),
  32: l("Ова не значи дека пријава не може да се поднесе; значи дека страницата не кажува каде надвор од институцијата.", "This does not mean a report cannot be made; it means the page does not say where outside the institution."),
  33: l("Ова не значи дека списокот не постои; значи дека не го најдовме на страницата.", "This does not mean the list does not exist; it means we did not find it on the page."),
  34: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  35: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  36: l("Ова не значи дека проблем не може да се пријави: телефони и е-пошта се наведени на „Контакт“.", "This does not mean a problem cannot be reported: telephones and e-mail are given on “Contact”."),
  37: l("Ова не значи дека бројот го нема никаде на сајтот; прочитана е само насловната.", "This does not mean the number is nowhere on the site; only the home page was read."),
  38: l("Ова не значи дека одлуката е скриена: датотеката е на сајтот. Значи дека не е објавена како вест.", "This does not mean the decision is hidden: the file is on the site. It means it was not announced as news."),
}

/** „Најкраток начин да се поправи“. */
export const FIXES: Record<number, T> = {
  1: l('Објавете го буџетот како Word или Excel, или како PDF со текст во кирилица, заедно со ребалансите.', 'Publish the budget as Word or Excel, or as a PDF with Cyrillic text, together with the revisions.'),
  2: l('Објавете ја завршната сметка како PDF со текст во кирилица или како Excel.', 'Publish the final account as a PDF with Cyrillic text, or as Excel.'),
  3: l('Објавувајте го гласникот како PDF со текст, не како скенирана слика.', 'Publish the gazette as a PDF with text, not as a scan.'),
  4: l('Објавете го Статутот како PDF со текст.', 'Publish the Statute as a PDF with text.'),
  5: l('Објавете ги кварталните извештаи како PDF со текст или Excel.', 'Publish the quarterly reports as PDF with text, or Excel.'),
  7: l('Додајте опис на сликите што носат информација, име на секој линк, и текстуална верзија на календарот и шемата.', 'Add a description to the pictures that carry information, a name to every link, and a text version of the calendar and the chart.'),
  9: l('Избришете ги или сокријте ги страниците од шаблонот.', 'Delete or hide the template pages.'),
  11: l('Пренасочете ја адресата http:// кон https://.', 'Redirect the http:// address to https://.'),
  12: l('Додајте го заглавието Strict-Transport-Security.', 'Add the Strict-Transport-Security header.'),
  15: l('Користете адреси на доменот на општината.', 'Use addresses on the municipality’s domain.'),
  29: l("Буџетот, договорите и дозволите да се објават како табели (на пример Excel или CSV).", "Publish the budget, contracts and permits as tables (for example Excel or CSV)."),
  30: l("Поканата да се стави на сајтот истиот ден кога седницата се свикува.", "Put the invitation on the site the same day the session is called."),
  31: l("Секој советник да добие службена е-пошта и таа да се објави покрај името.", "Give every councillor an official e-mail address and publish it beside the name."),
  32: l("На страницата за пријавување да се додаде и надворешно тело, на пример Државната комисија за спречување на корупцијата, со контакт.", "Add an outside body to the reporting page, for example the State Commission for Prevention of Corruption, with its contact."),
  33: l("На страницата да се додадат списокот и лицето, со телефон и е-пошта.", "Add the list and the officer, with telephone and e-mail, to the page."),
  34: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  35: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  36: l("Да се додаде краток формулар за пријавување проблем.", "Add a short form for reporting a problem."),
  37: l("Бројот 112 да се додаде на насловната.", "Add the number 112 to the home page."),
  38: l("За секоја измена на буџетот да се објави кратка вест: колку пари, за што и зошто.", "Publish a short post for every budget change: how much money, for what and why."),
}

export const CONTEXT: Record<number, { text: T; source: number }> = {
  3: { text: l('Октомвриското издание е PDF од 202 страници и 14 MB; бројот 09 има 6 страници.', 'The October issue is a 202-page, 14 MB PDF; issue 09 has 6 pages.'), source: 3 },
}
