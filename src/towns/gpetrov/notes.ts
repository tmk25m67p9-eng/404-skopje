import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Gjorče Petrov finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding. Drafted by an unattended run on 18 Dec 2026 for the substantial and important findings. NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  2: l('Ова не значи дека извештајот не е објавен или дека е погрешен. Значи дека текстот не може да се пребара или копира.', 'This does not mean the report is not published or is wrong. It means its text cannot be searched or copied.'),
  4: l('Ова не е пропуст само по себе: националниот портал е местото каде што се објавуваат набавките.', 'This is not a failing in itself: the national portal is where procurement is published.'),
  5: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened.'),
  10: l('Ова не значи дека понов план не постои; значи дека на страницата е само овој.', 'This does not mean no newer plan exists; it means only this one is on the page.'),
  17: l('Ова не значи дека содржината не е на македонски; се однесува на наведените натписи. Не е прегледана секоја страница.', 'This does not mean the content is not in Macedonian; it is about the labels named. Not every page was looked at.'),
  20: l('Ова не значи дека општината ги нема овие податоци; може да се на друга страница. Значи дека на денот на проверката на овие страници немаше содржина.', 'This does not mean the municipality lacks this information; it may be on another page. It means these pages had no content on the day of the check.'),
  22: l('Ова не значи дека сајтот е нападнат или дека нечии податоци протекле; значи дека овие поставки не се испраќаат. Ништо не е пробано за да се влезе во сајтот.', 'This does not mean the site was attacked or that anyone’s data leaked; it means these settings are not sent. Nothing was tried to get into the site.'),
  23: l('Ова не значи дека сајтот следи посетители; значи дека прелистувачот се поврзува со надворешна мрежа пред да се избере. Што прави таа мрежа со барањето не е проверено.', 'This does not mean the site tracks visitors; it means the browser connects to an outside network before any choice. What that network does with the request was not checked.'),
  // added 20 December 2026, not reviewed by a person
  31: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  1: l('Ова не значи дека листата не се води внатре во општината. Значи дека објавената листа е скенирана и е од ноември 2023. Во библиотеката на датотеки на сајтот не најдовме понова листа; на друго место не е барана.', 'This does not mean the list is not kept inside the municipality. It means the published list is a scan and dates from November 2023. No newer list was found in the site’s file library; elsewhere it was not searched for.'),
  3: l('Ова не значи дека сите документи се скенирани: повеќето што ги отворивме се пребаруваат. Избраните документи не се случаен примерок.', 'This does not mean all documents are scans: most we opened can be searched. The documents chosen are not a random sample.'),
  6: l('Ова не значи дека извештаите не се изготвени: вториот и третиот квартал се во Службен гласник 13/2026. Значи дека не се на својата страница.', 'This does not mean the reports were not made: the second and third quarters are in Official Gazette 13/2026. It means they are not on their page.'),
  7: l('Ова не значи дека ребалансот не е објавен: тој е во Службен гласник 10/2026 и 13/2026. Значи дека страницата за измени на буџетот не го има.', 'This does not mean the rebalance is unpublished: it is in Official Gazette 10/2026 and 13/2026. It means the budget revisions page does not have it.'),
  8: l('Ова не значи дека е скриена одлука: можно е бројот да не е издаден. Општината не е прашана.', 'This does not mean a decision is hidden: the number may not have been issued. The municipality was not asked.'),
  9: l('Ова не значи дека нема каде да се пријави: законот ги определува надворешните органи. Значи дека страницата не ги наведува.', 'This does not mean there is nowhere to report: the law names outside bodies. It means the page does not name them.'),
  11: l('Автоматската проверка опфаќа пет страници и наоѓа само дел од пречките. Не е целосна проверка на пристапноста.', 'The automatic check covers five pages and finds only part of the barriers. It is not a full accessibility check.'),
  12: l('Празен опис е точен за украсна слика. Не е гледано која слика е украс, а која носи информација. Втор независен одговор е наведен за повторната проверка.', 'An empty description is right for a decorative picture. Which picture is decoration and which carries information was not looked at. A second independent answer is due in the re-check.'),
  13: l('Ова не значи дека текстот е погрешен. Значи дека читачите на екран го читаат со англиски глас.', 'This does not mean the text is wrong. It means screen readers read it with an English voice.'),
  14: l('Ова не значи дека нема изјава или начин за пријавување: има и едно и друго. Значи дека изјавата е само на англиски и не е на своја страница.', 'This does not mean there is no statement or no way to report a barrier: there is both. It means the statement is only in English and not on a page of its own.'),
  15: l('Мерено е од еден компјутер, без кеш. Не значи дека секоја посета трае толку.', 'It was measured from one computer, with no cache. It does not mean every visit takes that long.'),
  16: l('Ова не значи дека текстот не се чита: човекот ги чита зборовите. Значи дека пребарувањето не ги наоѓа.', 'This does not mean the text cannot be read: a person reads the words. It means search does not find them.'),
  18: l('Ова не значи дека општината мора да објави на англиски: прашање на проценка. Значи дека посетител што не чита македонски нема страница.', 'This does not mean the municipality must publish in English: it is a judgement check. It means a visitor who does not read Macedonian has no page.'),
  19: l('Мерено е од еден компјутер. Адресата може да се отвора од другаде; повторете друг ден.', 'It was measured from one computer. The address may open from elsewhere; repeat on another day.'),
  21: l('Ова не значи дека сајтот не е заштитен: тој се отвора преку https. Значи дека еден линк на секоја страница води до датотека преку http.', 'This does not mean the site is unprotected: it opens over https. It means one link on every page leads to a file over http.'),
  24: l('Ова не значи дека градинката нема службена адреса: може да има друга на сопствениот сајт.', 'This does not mean the kindergarten has no official address: it may have another on its own site.'),
  25: l('Ова не значи дека општината не предупредува жители: предупредувања може да има на друго место. Значи дека на насловната нема 112.', 'This does not mean the municipality does not warn residents: warnings may be elsewhere. It means the home page has no 112.'),
  27: l('Ова не значи дека буџетот не е објавен или дека бројките се погрешни. Значи дека повеќето страници се со латинични кодови, па македонско пребарување не ги наоѓа. Не е направена читлива копија.', 'This does not mean the budget is unpublished or that the figures are wrong. It means most pages are stored as Latin codes, so a Macedonian search does not find them. No readable copy was made.'),
  28: l('Ова не значи дека завршната сметка не е објавена. Значи дека најголемиот дел е со латинични кодови.', 'This does not mean the final account is unpublished. It means most of it is stored as Latin codes.'),
  29: l('Ова не значи дека извештаите не се објавени: сите четири за 2025 се на страницата. Значи дека повеќето страници се со латинични кодови.', 'This does not mean the reports are unpublished: all four for 2025 are on the page. It means most pages are stored as Latin codes.'),
  30: l('Ова не значи дека гласниците не се објавени: објавени се. Страниците се броени програмски; страница чиј запишан текст има латински зборови, а нема кирилица, се брои како латинични кодови.', 'This does not mean the gazettes are unpublished: they are. Pages were counted by program; a page whose stored text has Latin words and no Cyrillic counts as Latin codes.'),
  26: l('Формуларот не е испратен, па не знаеме што се случува со пријава. Не значи дека пријавите се игнорираат.', 'The form was not sent, so we do not know what happens to a report. It does not mean reports are ignored.'),
  39: l("Ова не значи дека општината нема понови податоци; значи дека не ги најдовме објавени во облик што може да се обработува.", "This does not mean the municipality has no newer data; it means we did not find it published in a form that can be processed."),
  40: l("Ова не значи дека записници не се водат; значи дека не ги најдовме на сајтот. Одлуките се печатат во службениот гласник.", "This does not mean no minutes are kept; it means we did not find them on the site. The decisions are printed in the official gazette."),
  41: l("Ова не значи дека адреси нема: тие се на насловната. Не знаеме од кога се таму. Ниту една порака не е испратена.", "This does not mean there are no addresses: they are on the home page. We do not know since when. No message was sent."),
  42: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
}

/** „Најкраток поправка“. */
export const FIXES: Record<number, T> = {
  1: l('Листата да се објави од оригиналниот текстуален документ, а датумот на ажурирање да стои на страницата.', 'Publish the list from the original text document, with its update date on the page.'),
  7: l('Изменетите буџети за 2025 и 2026 да се додадат на страницата за измени.', 'Add the revised budgets for 2025 and 2026 to the revisions page.'),
  8: l('Да се објави бројот 6 или на страницата да пишува дека не е издаден.', 'Publish number 6, or say on the page that it was not issued.'),
  9: l('Да се додаде орган надвор од општината кому може да се пријави, со неговиот контакт.', 'Add a body outside the municipality that a report can go to, with its contact.'),
  11: l('Да се поправи контрастот и да се дадат имиња на линковите и наслов на рамката.', 'Fix the contrast, and give the links names and the frame a title.'),
  12: l('Секоја слика-линк да добие опис што кажува каде води.', 'Give every picture that is a link a description that says where it leads.'),
  13: l('Јазикот на сајтот да се постави на македонски (mk).', 'Set the site’s language to Macedonian (mk).'),
  15: l('Сликите на насловната да се намалат и да се вчитуваат по потреба.', 'Shrink the home page images and load them as needed.'),
  16: l('Мешаните зборови да се напишат само со кирилица.', 'Write the mixed words in Cyrillic only.'),
  27: l('Буџетот да се објави од оригиналниот документ, со кирилица во Уникод фонт.', 'Publish the budget from the original document, in Cyrillic with Unicode fonts.'),
  28: l('Завршната сметка да се објави од оригиналниот документ, со кирилица во Уникод фонт.', 'Publish the final account from the original document, in Cyrillic with Unicode fonts.'),
  30: l('Табелите во гласниците да се објавуваат со кирилица во Уникод фонт.', 'Publish the tables in the gazettes in Cyrillic with Unicode fonts.'),
  25: l('Број 112 и дел за предупредувања да се ставаат на насловната.', 'Put 112 and a section for warnings on the home page.'),
  39: l("Буџетот за секоја година, договорите и дозволите да се објават како табели (на пример Excel или CSV).", "Publish every year's budget, the contracts and permits as tables (for example Excel or CSV)."),
  40: l("Записникот од секоја седница да се објави откако ќе се усвои.", "Publish the minutes of every session once they are adopted."),
  41: l("Адресата на секој советник да стои и покрај името на страницата за Советот, а адресите да се најдат и на „Контакти на вработени“.", "Put each councillor’s address beside the name on the Council page, and list the addresses on the staff contacts page too."),
  42: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
}

/** One neutral line next to a finding, with the finding it comes from. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  1: { text: l('Страницата „Информации од јавен карактер“ ги наведува двете лица за посредување со информации, со телефон и е-пошта.', 'The “Information of a public character” page names the two information officers, with telephone and email.'), source: 1 },
  3: { text: l('Статутот (38 од 38 страници) и Деловникот (44 од 45) се на кирилица и може да се пребаруваат.', 'The Statute (38 of 38 pages) and the Rules of Procedure (44 of 45) are in Cyrillic and can be searched.'), source: 3 },
  8: { text: l('Службените гласници од 2026 што ги има се 12 броја, од 3 до 301 страница; седум од нив се на кирилица на секоја страница.', 'The 2026 gazettes that exist are 12 issues, from 3 to 301 pages; seven of them are in Cyrillic on every page.'), source: 8 },
}
