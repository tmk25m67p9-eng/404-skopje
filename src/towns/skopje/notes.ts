import type { T } from '../../i18n'

/**
 * Short texts that stand next to a finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 18 Dec 2026 (piece 12a). NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  3: l('Ова е грешка во насловот; не значи дека бројките во извештајот се погрешни.', 'This is a slip in the title; it does not mean the figures in the report are wrong.'),
  4: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно. Раскинатите договори се вбројани, па збирот е поголем од она што навистина е договорено.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened. The terminated contracts are counted, so the total is larger than what is really under contract.'),
  15: l('Ова не значи дека сајтот е нападнат или дека нечии податоци протекле; значи дека овие поставки не се испраќаат. Ништо не е пробано за да се влезе во сајтот.', 'This does not mean the site was attacked or that anyone’s data leaked; it means these settings are not sent. Nothing was tried to get into the site.'),
  16: l('Ова не значи дека сајтот следи посетители; значи дека прелистувачот се поврзува со надворешна мрежа пред да се избере. Што прави таа мрежа со барањето не е проверено.', 'This does not mean the site tracks visitors; it means the browser connects to an outside network before any choice. What that network does with the request was not checked.'),
  // added 20 December 2026, not reviewed by a person
  17: l('Ова не значи дека изјавата никогаш не постоела или дека некој веќе го прекршил законот; значи дека не ја најдовме на 19.12.2026. За сајтови што веќе постојат, законот важи од 1 јануари 2027.', 'This does not mean a statement never existed or that anyone has already broken the law; it means we did not find one on 19 Dec 2026. For websites that already exist, the law applies from 1 January 2027.'),
  1: l('Ова не значи дека буџетот не е објавен: објавен е. Значи дека текстот во него не може да се пребара или копира.', 'This does not mean the budget is not published: it is. It means its text cannot be searched or copied.'),
  2: l('Ова не значи дека годишната сметка не е објавена ниту дека бројките во неа се погрешни. Значи дека текстот не може да се пребара или копира.', 'This does not mean the annual account is not published or that its figures are wrong. It means its text cannot be searched or copied.'),
  5: l('Ова не значи дека седниците не се одржуваат или дека одлуките не се јавни. Значи дека на страницата „Совет“ не најдовме дневен ред, записник или одлуки; можеби се на адреса што не ја најдовме.', 'This does not mean sessions are not held or decisions are not public. It means we found no agenda, minutes or decisions on the “Council” page; they may be at an address we did not find.'),
  6: l('Ова не значи дека Градот нема план за итни случаи. Значи дека на насловната не најдовме 112 ни предупредување.', 'This does not mean the City has no emergency plan. It means we found no 112 and no warning on the home page.'),
  7: l('Ова не значи дека пријавите не стигнуваат до Градот. Ништо не е испратено. Значи дека копчето „Пријави проблем“ на македонски не води до формулар. Друг формулар на македонски постои под името „Граѓанска иницијатива“.', 'This does not mean reports do not reach the City. Nothing was sent. It means the Macedonian “Report a problem” button leads to no form. Another Macedonian form exists under the name “Civic initiative”.'),
  8: l('Ова не значи дека Градот ги користи податоците погрешно. Значи дека на страницата не најдовме известување.', 'This does not mean the City misuses the data. It means we found no notice on the page.'),
  9: l('Ова не значи дека картичката не постои. Значи дека линкот од насловната не работи.', 'This does not mean the card does not exist. It means the link from the home page does not work.'),
  10: l('Ова не значи дека сајтот не може да се користи со читач на екран. Автоматската проверка не вели што е на линковите.', 'This does not mean the site cannot be used with a screen reader. The automatic check does not say what is on the links.'),
  11: l('Ова не значи дека сајтот не може да се користи: автоматската проверка наоѓа само дел од пречките.', 'This does not mean the site cannot be used: the automatic check finds only part of the barriers.'),
  12: l('Ова не значи дека сајтот не работи на телефон. Значи дека три од пет страници се пошироки од екранот.', 'This does not mean the site does not work on a phone. It means three of five pages are wider than the screen.'),
  13: l('Ова не значи дека сајтот е бавен за секого: зависи од врската. Значи дека страниците се тешки за телефонска врска.', 'This does not mean the site is slow for everyone: it depends on the connection. It means the pages are heavy for a phone connection.'),
  14: l('Ова не значи дека гласникот е небезбеден за читање. Значи дека врската до него не е заштитена.', 'This does not mean the gazette is unsafe to read. It means the connection to it is not protected.'),
  20: l("Ова не значи дека Градот нема поновни податоци; значи дека на порталот не ги најдовме.", "This does not mean the City has no newer data; it means we did not find it on the portal."),
  21: l("Ова не значи дека список на информации нема; значи дека не го најдовме на прегледаните страници.", "This does not mean there is no list of information; it means we did not find one on the pages read."),
  22: l("Ова не значи дека пријава не може да се поднесе; значи дека страницата не кажува каде надвор од институцијата.", "This does not mean a report cannot be made; it means the page does not say where outside the institution."),
  23: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
}

/** „Најкраток поправка“: the smallest step that would close the finding. */
export const FIXES: Record<number, T> = {
  1: l('Буџетите да се објавуваат од оригиналниот текстуален документ, а не како скенирана слика.', 'Publish the budgets from the original text document, not as a scan.'),
  2: l('Годишната сметка да се објави и од оригиналниот документ.', 'Publish the annual account from the original document too.'),
  3: l('Насловот да се исправи во „01.01-30.09.2026“.', 'Correct the title to “01.01-30.09.2026”.'),
  6: l('Бројот 112 да се стави на насловната.', 'Put the number 112 on the home page.'),
  7: l('Копчето да води до страницата за пријава на проблем на македонски.', 'Make the button lead to a report-a-problem page in Macedonian.'),
  9: l('Линкот да се поправи или отстрани.', 'Fix or remove the link.'),
  20: l("На порталот да се додадат буџетот, имотот и набавките за 2026.", "Add the 2026 budget, property and procurement to the portal."),
  21: l("Покрај името и е-поштата на лицето за информации да стои и телефонот, а списокот на информации да се објави.", "Give the information officer’s telephone beside the name and e-mail, and publish the list of information."),
  22: l("На страницата за пријавување да се додаде и надворешно тело, на пример Државната комисија за спречување на корупцијата, со контакт.", "Add an outside body to the reporting page, for example the State Commission for Prevention of Corruption, with its contact."),
  23: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
}

/** One line of context, each from another finding. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  1: { text: l('Извештаите за извршување на буџетот (на пример третиот квартал 2026) имаат текст што се пребарува.', 'The budget-execution reports (for example the third quarter of 2026) have searchable text.'), source: 3 },
}
