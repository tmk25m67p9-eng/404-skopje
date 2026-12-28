import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Gazi Baba finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding. Drafted by an unattended run on 18 Dec 2026 for the substantial and important findings.
 * NOT yet reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  3: l('Ова не значи дека општината ги нема овие податоци; може да се на друга страница. Значи дека на денот на проверката на овие страници немаше содржина.', 'This does not mean the municipality lacks this information; it may be on another page. It means these pages had no content on the day of the check.'),
  4: l('Насловот не се гледа на екранот. Со читач на екран не е пробано.', 'The heading is not seen on screen. It was not tried with a screen reader.'),
  12: l('Ова не значи дека сајтот е нападнат или дека нечии податоци протекле; значи дека овие поставки не се испраќаат. Ништо не е пробано за да се влезе во сајтот.', 'This does not mean the site was attacked or that anyone’s data leaked; it means these settings are not sent. Nothing was tried to get into the site.'),
  13: l('Ова не значи дека сајтот следи посетители. Што прават надворешните мрежи со барањето не е проверено.', 'This does not mean the site tracks visitors. What the outside networks do with the request was not checked.'),
  16: l('Наодот кажува што е објавено. Ова не значи дека документите тешко се отвораат; се однесува на тоа каде стојат. Старите години не се отворени една по една.', 'The finding says what is published. This does not mean the documents are hard to open; it is about where they are. The older years were not opened one by one.'),
  19: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно. Раскинатите договори се вбројани, па збирот е поголем од она што навистина е договорено.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened. The terminated contracts are counted, so the total is larger than what is really under contract.'),
  23: l('Наодот кажува што е објавено. Броевите не се отворени, па не е познато дали може да се пребаруваат.', 'The finding says what is published. The issues were not opened, so it is not known whether they can be searched.'),
  24: l('Наодот кажува што е објавено. Дали по мај 2023 имало измени на Статутот не е проверено.', 'The finding says what is published. Whether the Statute was amended after May 2023 was not checked.'),
  29: l('Ова го пишува општината. Бројот на форуми и предлози и што од нив влегло во програмите не го проверивме.', 'This is what the municipality writes. We did not check the number of forums and proposals, or what of them went into the programmes.'),
  25: l('Ова не значи дека училиштето „25 Мај“ нема свој сајт; значи дека врската на оваа страница води до друго училиште.', 'This does not mean the “25 Maj” school has no site of its own; it means the link on this page leads to another school.'),
  27: l('Ова не значи дека училиштата немаат самоевалуација; значи дека не е најдено на проверените страници на денот на проверката.', 'This does not mean the schools have no self-evaluation; it means it was not found on the pages checked on the day of the check.'),
  // added 20 December 2026, not reviewed by a person
  1: l('Ова не значи дека општината ја ставила оваа содржина или дека е утврдено како стигнала таму; опишано е само што стои во кодот на страниците.', 'This does not mean the municipality put this content there, or that it is known how it got there; only what stands in the pages’ code is described.'),
  30: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  2: l('Ова не значи дека информациите ги нема. Значи дека менито води до страници што не се отвораат; можеби се на друга адреса. Во списокот на страници на сајтот (sitemap) не ги најдовме ни на друга адреса.', 'This does not mean the information does not exist. It means the menu leads to pages that do not open; they may be at another address. We did not find them at another address in the site’s page list (sitemap) either.'),
  5: l('Ова не значи дека буџетот не е објавен: објавен е на друг сајт на општината. Значи дека оваа страница не го покажува.', 'This does not mean the budget is not published: it is on another site of the municipality. It means this page does not show it.'),
  6: l('Ова не значи дека градоначалникот не поднесувал извештаи. Значи дека на страницата за тоа не најдовме подоцнежен.', 'This does not mean the mayor made no later reports. It means we found no later one on the page made for them.'),
  7: l('Ова не значи дека никој не може да го чита сајтот на друг јазик: машинскиот превод работи. Значи дека општината не нуди свои страници на англиски.', 'This does not mean no one can read the site in another language: the machine translation works. It means the municipality offers no pages of its own in English.'),
  8: l('Автоматската проверка не наоѓа сè и не мери колку е тешко на човек; бројките кажуваат колку правила се нарушени, не колку е непристапен сајтот.', 'An automatic check does not find everything and does not measure how hard it is for a person; the figures say how many rules are broken, not how inaccessible the site is.'),
  9: l('Ова не значи дека сите 4.763 слики носат информација: некои се декорација, а за нив празен опис е точен. Значи дека линковите без име се проблем во секој случај.', 'This does not mean all 4,763 pictures carry information: some are decoration, for which an empty description is right. It means links without a name are a problem in any case.'),
  10: l('Ова не значи дека сајтот не работи. Значи дека насловната е тешка за бавна врска; едно мерење не е просек.', 'This does not mean the site does not work. It means the home page is heavy for a slow connection; one measurement is not an average.'),
  11: l('Ова не значи дека сајтот не е пристапен; значи дека не најдовме изјава ниту начин да се пријави пречка.', 'This does not mean the site is not accessible; it means we found no statement and no way to report a barrier.'),
  14: l('Ова не значи дека податоците се користат погрешно. Значи дека на двете страници не најдовме известување; можеби е дадено на друго место.', 'This does not mean the data is misused. It means we found no notice on the two pages; it may be given elsewhere.'),
  15: l('Ова не значи дека буџетот не е објавен: објавен е. Значи дека поголемиот дел од табелите не се пребаруваат на македонски; граѓанскиот буџет е на кирилица.', 'This does not mean the budget is not published: it is. It means most of its tables cannot be searched in Macedonian; the citizens’ budget is in Cyrillic.'),
  17: l('Ова не значи дека извештајот не е изготвен. Значи дека не е на страницата, а рокот за него не е запишан во извор што го прочитавме.', 'This does not mean the report was not prepared. It means it is not on the page, and its deadline is not written in a source we read.'),
  18: l('Ова не значи дека набавките се тајни: договорите се на националниот портал. Значи дека планот и договорите ги нема на сајтот на општината.', 'This does not mean the procurement is secret: the contracts are on the national portal. It means the plan and contracts are not on the municipality’s own site.'),
  26: l('Ова не значи дека училиштата не ги објавиле документите: можеби се на нивните сајтови. Значи дека страниците на општината ги најавуваат, а не ги нудат.', 'This does not mean the schools have not published the documents: they may be on their own sites. It means the municipality’s pages announce them but do not offer them.'),
  20: l('Ова не значи дека општината не дава информации. Значи дека листата, која кажува што може да се побара, е стара.', 'This does not mean the municipality gives no information. It means the list, which says what can be asked for, is old.'),
  21: l('Ова не значи дека барањата не се одговараат: бројките во извештаите не се прочитани. Значи дека извештаите не можат да се пребарат.', 'This does not mean requests go unanswered: the figures in the reports were not read. It means the reports cannot be searched.'),
  22: l('Ова не значи дека седниците не се одржани или дека записници не постојат. Значи дека не ги најдовме на страницата за записници.', 'This does not mean the sessions were not held or that minutes do not exist. It means we did not find them on the minutes page.'),
  56: l("Ова не значи дека рокот е прекус: објавата е навреме, а анкетата трае 33 дена.", "This does not mean the notice is too short: it came in time, and the survey runs for 33 days."),
  57: l("Ова не значи дека пријава не може да се поднесе; значи дека страницата не кажува каде надвор од институцијата.", "This does not mean a report cannot be made; it means the page does not say where outside the institution."),
  58: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  59: l("Ова не значи дека општината не одговара; значи дека прашања и одговори не најдовме објавени.", "This does not mean the municipality does not answer; it means we found no published questions and answers."),
  60: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  61: l("Ова не значи дека пријавите не се решаваат; значи дека исходот не се гледа на сајтот.", "This does not mean reports are not dealt with; it means the outcome is not shown on the site."),
  62: l("Ова не значи дека бројот го нема никаде на сајтот; прочитана е само насловната.", "This does not mean the number is nowhere on the site; only the home page was read."),
  63: l("Ова не значи дека советникот нема адреса; значи дека во списокот е погрешно напишана.", "This does not mean the councillor has no address; it is mistyped in the list."),
}

/** The shortest fix. */
export const FIXES: Record<number, T> = {
  2: l('Да се поправат или отстранат трите линка во менито.', 'Repair or remove the three menu links.'),
  9: l('Секој линк да добие име, а секоја информативна слика опис.', 'Give every link a name and every informative picture a description.'),
  15: l('Буџетот да се подготви и извезе со кирилица во Уникод фонт.', 'Prepare and export the budget in Cyrillic with Unicode fonts.'),
  20: l('Да се усвои и објави нова листа на информации.', 'Adopt and publish a new list of information.'),
  22: l('Записниците од 19-та седница натаму да се објават на истата страница.', 'Publish the minutes from the 19th session on, on the same page.'),
  1: l('Да се најде и отстрани скриената содржина и да се провери како е вметната.', 'Find and remove the hidden content and check how it was inserted.'),
  3: l('Празните страници да се пополнат или да се отстранат од менито.', 'Fill the empty pages or take them out of the menu.'),
  17: l('Третиот квартален извештај да се додаде на страницата за 2026.', 'Add the third-quarter report to the 2026 page.'),
  18: l('Плановите за 2025 и 2026 да се додадат на страницата за набавки.', 'Add the 2025 and 2026 plans to the procurement page.'),
  26: l('Линковите до годишната програма, извештајот и завршната сметка да се додадат на страниците на училиштата.', 'Add the links to the annual programme, report and final account to the schools’ pages.'),
  21: l('Извештаите да се објават и од оригиналниот текстуален документ.', 'Publish the reports from the original text document too.'),
  56: l("Презентациите да почнуваат по 16 часот.", "Start presentations after 16:00."),
  57: l("На страницата за пријавување да се додаде и надворешно тело, на пример Државната комисија за спречување на корупцијата, со контакт.", "Add an outside body to the reporting page, for example the State Commission for Prevention of Corruption, with its contact."),
  58: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  59: l("Најчестите прашања и одговорите да се објават, без имиња.", "Publish the most common questions and their answers, without names."),
  60: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  61: l("Пријавените проблеми и што е направено да се прикажуваат, без имиња.", "Show reported problems and what was done, without names."),
  62: l("Бројот 112 да се додаде на насловната.", "Add the number 112 to the home page."),
  63: l("Да се избрише вишокот буква во адресата.", "Remove the extra letter from the address."),
}

export const CONTEXT: Record<number, { text: T; source: number }> = {
  5: { text: l('Сајтот „Бизнис инфо центар“ има страници за буџетот од 2006 до 2026.', 'The “Business info centre” site has budget pages from 2006 to 2026.'), source: 16 },
}
