import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Butel finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 18 Dec 2026. NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  3: l('Ова не значи дека општината продава нешто или дека некој платил преку овие страници; тоа се страници од програмата на сајтот. Не е пробано да се нарача.', 'This does not mean the municipality sells anything or that anyone paid through these pages; they come with the site’s software. No order was tried.'),
  4: l('Ова не влегува во содржината што ја објавува општината и не значи дека другите страници се погрешни. Кога и како останале страниците не е познато.', 'This is not part of what the municipality publishes, and does not mean the other pages are wrong. When and how the pages were left there is not known.'),
  // added 20 December 2026, not reviewed by a person
  15: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  16: l('Ова не значи дека изјавата никогаш не постоела или дека некој веќе го прекршил законот; значи дека не ја најдовме на 19.12.2026. За сајтови што веќе постојат, законот важи од 1 јануари 2027.', 'This does not mean a statement never existed or that anyone has already broken the law; it means we did not find one on 19 Dec 2026. For websites that already exist, the law applies from 1 January 2027.'),
  17: l('Ова не значи дека насловната не може да се отвори; значи дека читач на екран не кажува каде води овој линк.', 'This does not mean the home page cannot be opened; it means a screen reader does not say where this link leads.'),
  18: l('Ова не значи дека целиот сајт не може да се користи со читач на екран; значи дека наведените линкови и слики немаат име или опис. Пробано е со автоматска алатка, а не со читач на екран.', 'This does not mean the whole site cannot be used with a screen reader; it means the links and images named have no name or description. It was checked with an automatic tool, not with a screen reader.'),
  5: l('Ова не значи дека целата страница на тимот не работи; значи дека линковите на насловната до страниците на поединечните членови одговараат со „не е пронајдено“.', 'This does not mean the team page as a whole is down; it means the links on the home page to the individual members’ pages answer “not found”.'),
  6: l('Ова не значи дека е потврдено што прават скриптите од другите адреси, ниту зошто се таму; тие не се превземени и не се извршени. Значи само дека кодот на страниците ги вчитува.', 'This does not mean it is confirmed what the scripts from the other addresses do, or why they are there; they were not downloaded or run. It means only that the pages’ code loads them.'),
  7: l('Ова не значи дека документите не постојат; значи дека овие адреси одговорија „не е пронајдено“ на 18.12.2026. Еден линк што не одговара може да одговори подоцна.', 'This does not mean the documents do not exist; it means these addresses answered “not found” on 18 Dec 2026. A link that fails once may answer later.'),
  9: l('Ова не значи дека броевите 15 и 16 не се издадени; значи дека не се наведени на страницата.', 'This does not mean numbers 15 and 16 were not issued; it means they are not listed on the page.'),
  10: l('Ова не значи дека одлуките не се донесени; значи дека страниците без текст не се пребаруваат. Прочитани се сите девет броја што се отвораат.', 'This does not mean the decisions were not made; it means pages without text cannot be searched. All nine issues that open were read.'),
  11: l('Ова не значи дека документите се неточни; значи дека пребарување со кирилица не ги наоѓа зборовите во нив.', 'This does not mean the documents are wrong; it means a search in Cyrillic does not find the words in them.'),
  12: l('Ова не значи дека извештајот не е изработен; значи дека датотеката е слика без текст. Прочитан е само еден извештај.', 'This does not mean the report was not made; it means the file is a picture with no text. Only one report was read.'),
  13: l('Ова не значи дека бројките се погрешни; значи дека текстот во дел од страниците е со латинични кодови. Не е проверено дали тоа е завршната сметка.', 'This does not mean the figures are wrong; it means the text on part of the pages is stored as Latin codes. It was not checked whether this is the final account.'),
  14: l('Ова не значи дека адресите не работат; значи дека не се на официјален домен. Не се читани сајтовите на училиштата.', 'This does not mean the addresses do not work; it means they are not on an official domain. The schools’ own sites were not read.'),
  1: l('Ова не значи дека е утврдено зошто текстот е таму; опишано е само што стои во кодот на страницата.', 'This does not mean it has been found why the text is there; only what stands in the page’s code is described.'),
  2: l('Ова не значи дека објавите ги напишала општината; не е прочитано кој ги објавил, ниту зошто се таму.', 'This does not mean the municipality wrote the posts; who published them was not read.'),
  29: l("Ова не значи дека веста е намерно погрешна. Споредена е со предлогот; усвоениот буџет не го најдовме како посебна датотека.", "This does not mean the post is wrong on purpose. It was compared with the proposal; we did not find the adopted budget as a separate file."),
  30: l("Ова не значи дека општината нема вакви податоци; значи дека не ги најдовме објавени во облик што може да се обработува.", "This does not mean the municipality has no such data; it means we did not find it published in a form that can be processed."),
  31: l("Ова не значи дека записници не се водени; значи дека овие три не ги најдовме на страницата.", "This does not mean no minutes were kept; it means we did not find these three on the page."),
  32: l("Ова не значи дека советниците не може да се најдат; значи дека на сајтот нема службена адреса за секого.", "This does not mean councillors cannot be reached; it means the site has no official address for each of them."),
  33: l("Ова не значи дека извештајот не е изготвен; значи дека не го најдовме на страницата.", "This does not mean the report was not made; it means we did not find it on the page."),
  34: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  35: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  36: l("Ова не значи дека пријавите не се решаваат; значи дека исходот не се гледа на сајтот.", "This does not mean reports are not dealt with; it means the outcome is not shown on the site."),
  37: l("Ова не значи дека бројот го нема никаде на сајтот; прочитана е само насловната.", "This does not mean the number is nowhere on the site; only the home page was read."),
}

/** „Најкратка поправка“. */
export const FIXES: Record<number, T> = {
  5: l('Линкот да се поправи или да се тргне од насловната.', 'Fix the link or take it off the home page.'),
  6: l('Страниците да се прегледаат и вметнатиот код да се отстрани од содржината и од темата на сајтот.', 'Have the pages checked and the inserted code removed from the content and the site’s theme.'),
  7: l('Секој линк да се отвори и да се поправи или да се тргне.', 'Open each link and fix it or remove it.'),
  9: l('Броевите 15 и 16 да се додадат, а линковите за бр. 9, 13 и 18 да се поправат.', 'Add numbers 15 and 16 and correct the links for nos. 9, 13 and 18.'),
  10: l('Гласникот да се објавува од оригиналниот текстуален документ, не како скенирана слика.', 'Publish the gazette from the original text document, not as a scan.'),
  11: l('Статутот и Деловникот да се објават од оригиналниот документ со кирилица.', 'Publish the Statute and Rules of Procedure from the original document in Cyrillic.'),
  12: l('Извештајот да се објави од оригиналниот текстуален документ.', 'Publish the report from the original text document.'),
  13: l('Документите да се објават од оригиналот со кирилица што може да се пребарува.', 'Publish the documents from the original with Cyrillic text that can be searched.'),
  14: l('Училиштата и градинката да користат адреси на официјален домен.', 'Let the schools and the kindergarten use addresses on an official domain.'),
  3: l('Страниците од продавницата да се тргнат.', 'Take the shop pages down.'),
  29: l("Веста да се исправи или да се објасни што е вброено во 63%.", "Correct the post, or explain what the 63% includes."),
  30: l("Буџетот, договорите и дозволите да се објават како табели (на пример Excel или CSV).", "Publish the budget, contracts and permits as tables (for example Excel or CSV)."),
  31: l("Да се објават записниците од 2., 3. и 4. седница.", "Publish the minutes of the 2nd, 3rd and 4th sessions."),
  32: l("Секој советник да добие службена е-пошта и таа да се објави покрај името.", "Give every councillor an official e-mail address and publish it beside the name."),
  33: l("Да се објават извештајот за 2025 и важечкиот список на информации.", "Publish the report for 2025 and the current list of information."),
  34: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  35: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  36: l("Пријавените проблеми и што е направено да се прикажуваат, без имиња.", "Show reported problems and what was done, without names."),
  37: l("Бројот 112 да се додаде на насловната.", "Add the number 112 to the home page."),
}

/** One line of context beside a finding. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  7: { text: l('Од 456 проверени адреси на документи, 33 одговорија „не е пронајдено“.', 'Of 456 document addresses checked, 33 answered “not found”.'), source: 7 },
  6: { text: l('104 од 158 страници носат блок со код што се однесува само на iPhone и iPad.', '104 of 158 pages carry a block of code that acts only for iPhone and iPad.'), source: 6 },
}
