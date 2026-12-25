import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Saraj finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 18 Dec 2026 (piece 10a) for the substantial and important
 * findings, following Centar's. NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  4: l('Ова не значи дека завршната сметка за 2018 не постои; значи дека оваа врска отвора друг документ.', 'This does not mean the final account for 2018 does not exist; it means this link opens another document.'),
  5: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened.'),
  8: l('Ова не значи дека општината ги нема овие податоци; може да се на друга страница. Три од петте празни страници се видени само во списокот на страници на сајтот, а не отворени.', 'This does not mean the municipality lacks this information; it may be on another page. Three of the five empty pages were seen only in the site’s list of pages, not opened.'),
  9: l('Ова не значи дека некој може да влезе во администрацијата. Не е пробано да се влезе.', 'This does not mean anyone can get into the administration. No sign-in was tried.'),
  15: l('Ова не значи дека содржината не е на македонски; се однесува на наведените натписи. Не е прегледана секоја страница.', 'This does not mean the content is not in Macedonian; it is about the labels named. Not every page was looked at.'),
  18: l('Ова не значи дека сајтот е нападнат или дека нечии податоци протекле; значи дека овие поставки не се испраќаат. Ништо не е пробано за да се влезе во сајтот.', 'This does not mean the site was attacked or that anyone’s data leaked; it means these settings are not sent. Nothing was tried to get into the site.'),
  // added 20 December 2026, not reviewed by a person
  20: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  // substantial
  1: l('Ова не значи дека буџетот не е објавен: објавен е. Значи дека текстот во него не може да се пребара или копира. Буџетот за 2023 и донесените буџети за 2025 и 2026 не се прочитани.', 'This does not mean the budget is not published: it is. It means the text in it cannot be searched or copied. The 2023 budget and any adopted 2025 or 2026 budget were not read.'),
  2: l('Ова не значи дека завршната сметка не е објавена ниту дека бројките во неа се погрешни. Значи дека текстот не може да се пребара или копира.', 'This does not mean the final account is not published, or that its figures are wrong. It means the text cannot be searched or copied.'),
  3: l('Ова не значи дека буџет за 2025 и 2026 не е донесен. Значи дека не го најдовме на сајтот; може да е на адреса што не ја најдовме.', 'This does not mean no budget was adopted for 2025 and 2026. It means we did not find it on the site; it may be at an address we did not find.'),
  16: l('Ова не значи дека општината нема план за итни случаи. Значи дека на насловната не го најдовме бројот 112 ниту предупредување. Проверена е само насловната, еден ден.', 'This does not mean the municipality has no emergency plan. It means we did not find the number 112 or a warning on the home page. Only the home page was checked, on one day.'),
  19: l('Ова не значи дека сајтот не може да се користи со читач на екран. Автоматската проверка не вели што е на линковите; пет страници не се сите.', 'This does not mean the site cannot be used with a screen reader. The automatic check does not say what is on the links; five pages are not all of them.'),
  // important
  6: l('Ова не значи дека гласник не е издаден по февруари 2025. Значи дека на сајтот нема нов број; гласникот може да се објавува на друго место.', 'This does not mean no gazette has been issued since February 2025. It means the site has no newer issue; the gazette may be published elsewhere.'),
  7: l('Ова не значи дека записници не се водат. Значи дека не најдовме записник или резиме на сајтот. Вестите за седниците се кратки.', 'This does not mean minutes are not kept. It means we found no minutes or summary on the site. The news items on sessions are short.'),
  10: l('Ова не значи дека пријавите не стигнуваат до општината. Ништо не е испратено, па не знаеме. Значи дека едната страница не прикажува формулар и дека не се гледа што било со пријавата.', 'This does not mean reports do not reach the municipality. Nothing was sent, so we do not know. It means one page shows no form and nothing shows what became of a report.'),
  11: l('Ова не значи дека сајтот не може да се користи. Автоматската проверка наоѓа дел од пречките; пет страници не се сите.', 'This does not mean the site cannot be used. The automatic check finds only some barriers; five pages are not all of them.'),
  12: l('Ова не значи дека општината не прави ништо за пристапноста. Значи дека изјава не најдовме на насловната ни во менито.', 'This does not mean the municipality does nothing for accessibility. It means we found no statement on the home page or in the menu.'),
  13: l('Ова не значи дека сајтот е бавен за секого: бавноста зависи од врската. Значи дека насловната е тешка за телефон со слаб интернет.', 'This does not mean the site is slow for everyone: that depends on the connection. It means the home page is heavy for a phone on a weak connection.'),
  14: l('Ова не значи дека текстот е погрешно напишан за окото: буквите изгледаат исти. Значи дека пребарувањето по тие зборови не ги наоѓа.', 'This does not mean the text looks wrong: the letters look the same. It means a search for those words does not find them.'),
  17: l('Ова не значи дека Facebook собира лични податоци од посетителите; тоа не го проверивме. Значи дека барањата тргнуваат пред посетителот да избере, при мерење без клик на известувањето.', 'This does not mean Facebook collects personal data from visitors; we did not check that. It means the requests go out before the visitor chooses, measured without clicking the notice.'),
  30: l("Ова не значи дека извештаите не се изготвени; значи дека не ги најдовме на сајтот.", "This does not mean the reports were not made; it means we did not find them on the site."),
  31: l("Ова не значи дека општината нема вакви податоци; значи дека не ги најдовме објавени во облик што може да се обработува.", "This does not mean the municipality has no such data; it means we did not find it published in a form that can be processed."),
  32: l("Ова не значи дека пријава не може да се поднесе; значи дека страницата не кажува каде надвор од институцијата.", "This does not mean a report cannot be made; it means the page does not say where outside the institution."),
  33: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  34: l("Ова не значи дека општината не одговара; значи дека прашања и одговори не најдовме објавени.", "This does not mean the municipality does not answer; it means we found no published questions and answers."),
  35: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  36: l("Ова не значи дека Деловникот е скриен: објавен е и се чита на екран.", "This does not mean the rules are hidden: they are published and can be read on screen."),
}

/** „Најкраток поправка“: the smallest step that would close the finding. */
export const FIXES: Record<number, T> = {
  1: l('Буџетот да се објавува од оригиналниот текстуален документ, а не како скенирана слика.', 'Publish the budget from the original text document, not as a scan.'),
  2: l('Завршната сметка да се објави и од оригиналниот документ.', 'Publish the final account from the original document too.'),
  3: l('Донесените буџети за 2025 и 2026 да се додадат на списокот „Буџет“.', 'Add the adopted 2025 and 2026 budgets to the “Budget” list.'),
  4: l('Линкот „Завршна сметка 2018“ да води до завршната сметка.', 'Point the “final account 2018” link at the final account.'),
  10: l('Формуларот да се прикаже на страницата „Raporto probleme“ и да се додаде во менито.', 'Make the form appear on the “Raporto probleme” page and add it to the menu.'),
  16: l('Бројот 112 да се стави на насловната.', 'Put the number 112 on the home page.'),
  30: l("Кварталните извештаи да се објавуваат на иста страница со буџетот.", "Publish the quarterly reports on the same page as the budget."),
  31: l("Буџетот, договорите и дозволите да се објават како табели (на пример Excel или CSV).", "Publish the budget, contracts and permits as tables (for example Excel or CSV)."),
  32: l("На страницата за пријавување да се додаде и надворешно тело, на пример Државната комисија за спречување на корупцијата, со контакт.", "Add an outside body to the reporting page, for example the State Commission for Prevention of Corruption, with its contact."),
  33: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  34: l("Најчестите прашања и одговорите да се објават, без имиња.", "Publish the most common questions and their answers, without names."),
  35: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  36: l("Деловникот да се објави како документ со текст, на двата јазика.", "Publish the rules as a document with text, in both languages."),
}

/** One line of context, each from another finding. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  1: { text: l('Предлогот за буџет за 2026 има текст што се пребарува, но буквите се нечитливи при копирање.', 'The 2026 draft budget has searchable text, but the letters come out broken when copied.'), source: 1 },
}
