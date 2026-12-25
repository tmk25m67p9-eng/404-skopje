import type { T } from '../../i18n'

/**
 * Short texts that stand next to an Aerodrom finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 18 Dec 2026 for the important findings.
 * NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  4: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно. Раскинатите договори се вбројани, па збирот е поголем од она што навистина е договорено.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened. The terminated contracts are counted, so the total is larger than what is really under contract.'),
  5: l('Раскинувањето само по себе не значи дека некој погрешил. Одлуката на општината не ја видовме; причината е според „Призма“. Дали било платено нешто не е проверено.', 'A termination does not by itself mean that anyone did wrong. We have not seen the municipality’s decision; the reason is as Prizma reported it. Whether anything was paid was not checked.'),
  7: l('Ова не значи дека Статутот не важи или дека не е објавен. Која верзија важи не го утврдивме.', 'This does not mean the Statute is not in force or not published. We did not establish which version applies.'),
  11: l('Ова не значи дека општината ги нема овие податоци; може да се на друга страница. Значи дека на денот на проверката на овие страници немаше содржина.', 'This does not mean the municipality lacks this information; it may be on another page. It means these pages had no content on the day of the check.'),
  // added 20 December 2026, not reviewed by a person
  17: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  18: l('Ова не значи дека изјавата никогаш не постоела или дека некој веќе го прекршил законот; значи дека не ја најдовме на 19.12.2026. За сајтови што веќе постојат, законот важи од 1 јануари 2027.', 'This does not mean a statement never existed or that anyone has already broken the law; it means we did not find one on 19 Dec 2026. For websites that already exist, the law applies from 1 January 2027.'),
  19: l('Ова не значи дека насловната не може да се отвори; значи дека читач на екран не кажува каде води овој линк.', 'This does not mean the home page cannot be opened; it means a screen reader does not say where this link leads.'),
  6: l('Ова не значи дека бројките се погрешни или дека буџетот не е донесен; значи дека текстот во табелите не се пребарува со кирилица. Excel-табелите за првата измена имаат износи и шифри, но не и имиња на ставките.', 'This does not mean the figures are wrong or the budget was not adopted; it means the text in the tables cannot be searched in Cyrillic. The Excel tables for the first revision have amounts and codes, but not the names of the items.'),
  1: l('Ова не значи дека бројките во извештајот се погрешни; значи дека ниту една страница не се пребарува со кирилица: осум се слики, дванаесет се со латинични кодови.', 'This does not mean the figures in the report are wrong; it means no page can be searched in Cyrillic: eight are pictures, twelve are stored as Latin codes.'),
  2: l('Ова не значи дека сметките не се составени или не се предадени; ги читавме само објавените датотеки, и тоа четири од 18 за 2025.', 'This does not mean the accounts were not drawn up or filed; we read only the published files, and four of the 18 for 2025.'),
  3: l('Ова не значи дека извештајот не е изработен; значи само дека не го најдовме на двете страници каде се другите.', 'This does not mean the report was not made; only that we did not find it on the two pages where the others are.'),
  8: l('Ова не значи дека советниците немале покана порано; ја броиме веста на сајтот, не поканата до советниците.', 'This does not mean councillors had no invitation earlier; we count the news post on the site, not the invitation sent to councillors.'),
  9: l('Ова не значи дека документите не постојат; значи дека линкот на оваа листа не води до нив. Некои од нив можеби се само наслови.', 'This does not mean the documents do not exist; it means the link on this list does not lead to them. Some of them may be only headings.'),
  10: l('Ова е автоматска проверка на пет страници; не значи дека страниците не може да се користат, ниту дека се тестирани со читач на екран.', 'This is an automatic check of five pages; it does not mean the pages cannot be used, nor were they tested with a screen reader.'),
  12: l('Ова не значи дека општината не заштитува податоци; значи дека единствената страница за приватност е шаблонот. Ништо не беше испратено преку формуларот.', 'This does not mean the municipality does not protect data; it means the only privacy page is the template. Nothing was sent through the form.'),
  13: l('Ова не значи дека се собрани податоци за посетителите; барањата беа блокирани при проверката, а за услугите што го прават тоа не знаеме што собираат.', 'This does not mean visitor data was collected; the requests were blocked during the check, and we do not know what the services behind them collect.'),
  14: l('Ова не значи дека текстот е непрочитлив за човек; значи дека пребарувачот и читачот на екран може да ги прочитаат овие зборови погрешно.', 'This does not mean the text is unreadable for a person; it means a search or a screen reader may read these words wrongly.'),
  15: l('Ова не значи дека адресите не работат; значи дека не се на општинскиот домен.', 'This does not mean the addresses do not work; it means they are not on the municipality’s domain.'),
  16: l('Ова не значи дека ниедна услуга не се завршува онлајн; не го проверивме тоа (одлука е отворена).', 'This does not mean no service can be completed online; we did not check that (the result is open).'),
  33: l("Ова не значи дека одлуката е скриена: датотеките се на сајтот. Значи дека не е објавена како вест.", "This does not mean the decision is hidden: the files are on the site. It means it was not announced as news."),
  34: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  35: l("Ова не значи дека општината не одговара; значи дека прашања и одговори не најдовме објавени.", "This does not mean the municipality does not answer; it means we found no published questions and answers."),
  36: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  37: l("Ова не значи дека пријавите не се решаваат; значи дека исходот не се гледа. Порака не е испратена, па не знаеме дали потоа се бараат податоци.", "This does not mean reports are not dealt with; it means the outcome is not shown. No message was sent, so whether details are asked for later is not known."),
  38: l("Ова не значи дека материјалите не постојат; значи дека посетител без лозинка не може да ги отвори.", "This does not mean the materials do not exist; it means a visitor without a password cannot open them."),
  39: l("Ова не значи дека бројот го нема никаде на сајтот; прочитана е само насловната.", "This does not mean the number is nowhere on the site; only the home page was read."),
  40: l("Ова не значи дека објавата не се гледа на екран. Значи дека не може да се најде со пребарување и дека читач на екран нема што да прочита.", "This does not mean the notice cannot be seen on screen. It means a search cannot find it and a screen reader has nothing to read."),
}

/** „Најкратка поправка“. */
export const FIXES: Record<number, T> = {
  6: l('Табелите да се објават од оригиналниот документ со кирилица (или Excel со имиња на ставките), а не од стар фонт.', 'Publish the tables from the original document with Cyrillic text (or an Excel file with the names of the items), not from the old font.'),
  1: l('Кварталните извештаи да се објавуваат од оригиналниот текстуален документ, не како скенирана слика.', 'Publish the quarterly reports from the original text document, not as a scan.'),
  2: l('Годишните сметки да се објават и како документ со текст.', 'Publish the annual accounts as documents with text too.'),
  3: l('Образците К1–К3 за третиот квартал да се додадат на страницата „Квартални извештаи“.', 'Add the K1–K3 forms for the third quarter to the “Quarterly reports” page.'),
  8: l('Поканите да се објавуваат најмалку 7 дена пред седницата.', 'Publish the invitations at least 7 days before the session.'),
  9: l('Секој линк во листата да води до документот, или ставката да се отстрани.', 'Make each link on the list lead to its document, or remove the entry.'),
  11: l('Страниците „Карта“ и „Структура“ да се пополнат или да се тргнат од менито.', 'Fill the “Map” and “Structure” pages, or take them out of the menu.'),
  12: l('Известувањето за приватност да се напише за сајтот и за формуларот.', 'Write the privacy notice for the site and its form.'),
  14: l('Зборовите со мешани букви да се напишат повторно со кирилица.', 'Retype the mixed-letter words in Cyrillic.'),
  15: l('Одделенијата да користат адреси на домена на општината.', 'Let the units use addresses on the municipality’s domain.'),
  33: l("За секоја измена на буџетот да се објави кратка вест: колку пари, за што и зошто.", "Publish a short post for every budget change: how much money, for what and why."),
  34: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  35: l("Најчестите прашања и одговорите да се објават, без имиња.", "Publish the most common questions and their answers, without names."),
  36: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  37: l("Пријавените проблеми и што е направено да се прикажуваат, без имиња, а копчето да биде на македонски.", "Show reported problems and what was done, without names, and put the button in Macedonian."),
  38: l("Материјалите да се отворат за сите, или линкот да се тргне од насловната и да пишува дека е само за советници.", "Open the materials to everyone, or take the link off the home page and say it is for councillors only."),
  39: l("Бројот 112 да се додаде на насловната.", "Add the number 112 to the home page."),
  40: l("Објавите да се внесат како текст, а не како вметната датотека.", "Put the notices in as text, not as an inserted file."),
}

/** One line of context beside a finding. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  1: { text: l('Дванаесет од 20 страници имаат текст, но со латинични кодови.', 'Twelve of the 20 pages have text, but it is stored as Latin codes.'), source: 1 },
  6: { text: l('Предлогот за 2027 има 22 страници читливи со кирилица од 74.', 'The 2027 proposal has 22 pages readable in Cyrillic out of 74.'), source: 6 },
  2: { text: l('Годишниот извештај за 2025 е пребарлив на 30 од 31 страница.', 'The 2025 annual report can be searched on 30 of 31 pages.'), source: 6 },
  5: { text: l('Овој еден договор е 25 % од вредноста на сите 208 договори на порталот. Бидејќи е раскинат, тој збир е поголем од она што навистина е договорено.', 'This one contract is 25% of the value of all 208 contracts on the portal. As it was terminated, that total is larger than what is really under contract.'), source: 4 },
}
