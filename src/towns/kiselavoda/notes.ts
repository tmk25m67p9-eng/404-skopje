import type { T } from '../../i18n'

/**
 * Short texts that stand next to a Kisela Voda finding, by its number. They never change the finding itself and add no fact
 * that is not in a finding or its card (cards.json). Written 20 Dec 2026. NOT reviewed by a person.
 */
const l = (mk: string, en: string): T => ({ mk, en })

/** „Што ова не значи“: where the evidence stops. */
export const LIMITS: Record<number, T> = {
  // added 25 December 2026, not reviewed by a person
  9: l('Ова не значи дека програмите за 2025 и 2026 не се донесени; значи дека не е најдено на проверените страници на денот на проверката.', 'This does not mean the programmes for 2025 and 2026 were not adopted; it means it was not found on the pages checked on the day of the check.'),
  10: l('Ова не значи дека понов граѓански буџет не постои; значи дека не е најдено на проверените страници на денот на проверката.', 'This does not mean no newer citizens’ budget exists; it means it was not found on the pages checked on the day of the check.'),
  11: l('Вредноста на договорите не е исто што и платеното. Збирот е од списокот на порталот; секој договор во него не е отворен посебно. Раскинатиот договор е вброен, па збирот е поголем од она што навистина е договорено.', 'The value of contracts is not what was paid. The total is from the portal’s list; the contracts in it were not each opened. The terminated contract is counted, so the total is larger than what is really under contract.'),
  1: l('Ова не значи дека е утврдено зошто блокот е таму; опишано е само што стои во кодот на страницата.', 'This does not mean it has been found why the block is there; only what stands in the page’s code is described.'),
  2: l('Ова не значи дека новата адреса има проблем; таа поминува. Значи дека старата адреса, на која водат линкови и завршуваат е-пошти, не праќа цел синџир.', 'This does not mean the new address has a problem; it passes. It means the old address, which links and e-mail addresses still use, does not send the full chain.'),
  3: l('Ова не значи дека сајтот е често недостапен; не е мерено колку често. Значи дека на 16, 17, 18 и 20 декември дел од барањата добија „503“.', 'This does not mean the site is often unavailable; how often was not measured. It means that on 16, 17, 18 and 20 December some requests got “503”.'),
  4: l('Ова не значи дека договорите се скриени; значи дека не се на страницата на општината, туку на националниот портал.', 'This does not mean the contracts are hidden; it means they are not on the municipality’s page but on the national portal.'),
  5: l('Ова не значи дека законот е прекршен; за сајтови што веќе постојат, рокот е 31.12.2026. Значи дека не најдовме изјава на 20.12.2026.', 'This does not mean the law is broken; for sites already online the deadline is 31 Dec 2026. It means we found no statement on 20 Dec 2026.'),
  7: l('Ова не значи дека седниците не се одржани; значи дека нивните дневни редови не се на страницата што ги собира.', 'This does not mean sessions were not held; it means their agendas are not on the page that collects them.'),
  12: l('Ова не значи дека бројките се погрешни; значи дека текстот во страниците е со латинични кодови или е слика. Не е проверено дали усвоениот буџет се разликува од датотеката на сајтот, ниту дали ребалансот го заменува буџетот.', 'This does not mean the figures are wrong; it means the text in the pages is Latin codes or a picture. We did not check whether the adopted budget differs from the file on the site, or whether the revision replaces the budget.'),
  13: l('Ова не значи дека сајтот не може да се користи со читач на екран; значи дека овие линкови не кажуваат каде водат. Проверена е само насловната, со скрипта, а не со читач на екран.', 'This does not mean the site cannot be used with a screen reader; it means these links do not say where they lead. Only the home page was checked, by a script, not with a screen reader.'),
  14: l('Ова не значи дека сајтот воопшто не може да се користи со тастатура; значи дека наведените делови не поминаа. Пробано е по скрипта, а не од човек што секојдневно користи тастатура.', 'This does not mean the site cannot be used with a keyboard at all; it means the parts named did not pass. It was tried by script, not by a person who uses a keyboard every day.'),
  15: l('Ова не значи дека целиот сајт не може да се користи. Автоматската проверка наоѓа само дел од пречките, а пет страници не се сите.', 'This does not mean the whole site cannot be used. The automatic check finds only some barriers, and five pages are not all of them.'),
  16: l('Ова не значи дека е утврдено што прави кодот од надворешната адреса, ниту зошто скриптата е таму, ниту дека некој посетител е оштетен. Прочитани се шест страници, не сите.', 'This does not mean it has been found what the code from the outside address does, why the script is there, or that any visitor was harmed. Six pages were read, not all of them.'),
  8: l('Ова не значи дека записници не се водат; значи дека не ги најдовме. Датотеката со акти од 2024 и броевите на гласникот не се читани.', 'This does not mean minutes are not kept; it means we did not find them. The 2024 acts file and the gazette numbers were not read.'),
  27: l("Ова не значи дека општината нема вакви податоци; значи дека не ги најдовме објавени во облик што може да се обработува.", "This does not mean the municipality has no such data; it means we did not find it published in a form that can be processed."),
  28: l("Ова не значи дека училиштето нема овластено лице; значи дека контактот не го најдовме на прочитаните страници.", "This does not mean a school has no authorised person; it means we did not find the contact on the pages read."),
  29: l("Ова не значи дека општината не одговара; значи дека понови прашања и одговори не најдовме објавени.", "This does not mean the municipality does not answer; it means we found no newer published questions and answers."),
  30: l("Ова не значи дека мора да се дојде лично; дали барање се прима и по е-пошта не е проверено.", "This does not mean a visit is needed; whether a request is also accepted by e-mail was not checked."),
  31: l("Ова не значи дека пријавите не се решаваат; значи дека исходот не се гледа на сајтот.", "This does not mean reports are not dealt with; it means the outcome is not shown on the site."),
  32: l("Ова не значи дека ГИС порталот не работи за никого: можеби одбива само програми. Линкот до станицата за воздух не постои.", "This does not mean the GIS portal works for nobody: it may refuse only programs. The air-station link does not exist."),
  33: l("Ова не значи дека бројот го нема никаде на сајтот; прочитана е само насловната.", "This does not mean the number is nowhere on the site; only the home page was read."),
  34: l("Ова не значи дека одлуката е скриена: датотеката е на сајтот. Значи дека не е објавена како вест.", "This does not mean the decision is hidden: the file is on the site. It means it was not announced as news."),
}

/** „Најкратка поправка“. */
export const FIXES: Record<number, T> = {
  1: l('Скриениот блок да се отстрани од шаблонот на насловната.', 'Remove the hidden block from the home page’s template.'),
  2: l('На старата адреса да се постави цел синџир на сертификатот, или линковите и е-поштата да се префрлат на новата адреса.', 'Install the full certificate chain on the old address, or move the links and e-mail to the new address.'),
  5: l('Да се објави изјава за пристапност и да се додаде во подножјето.', 'Publish an accessibility statement and add it to the footer.'),
  12: l('Документите да се објават од оригиналот со кирилица што може да се пребарува.', 'Publish the documents from the original with Cyrillic text that can be searched.'),
  13: l('На секоја слика што е линк да ѝ се додаде опис што кажува каде води.', 'Give every picture that is a link a description that says where it leads.'),
  14: l('„Буџет“, „Е-услуги“ и „Администрација“ да станат линкови или копчиња до кои се стигнува со Tab, а избраното копче да се гледа.', 'Make “Budget”, “E-services” and “Administration” links or buttons that Tab reaches, and make the chosen button visible.'),
  15: l('На линковите без текст да им се додаде име и да се засили бојата на текстот со мал контраст.', 'Give the links without text a name and strengthen the colour of the low-contrast text.'),
  16: l('Скриптата да се отстрани од страниците и да се провери како влегла: додатоците, темата и сметките со пристап до сајтот.', 'Remove the script from the pages and check how it got in: the plug-ins, the theme and the accounts with access to the site.'),
  7: l('Дневните редови на новиот совет да се додадат на страницата „Дневни редови“.', 'Add the new council’s agendas to the “Agendas” page.'),
  27: l("Буџетот, договорите и дозволите да се објават како табели (на пример Excel или CSV).", "Publish the budget, contracts and permits as tables (for example Excel or CSV)."),
  28: l("Секое училиште да го објави контактот на лицето за заштитено пријавување.", "Every school should publish the contact of the person for protected reporting."),
  29: l("Најчестите прашања и одговорите да се објават, без имиња.", "Publish the most common questions and their answers, without names."),
  30: l("Најчестите барања да може да се пополнат и испратат преку интернет, а на страницата да пишува како се предаваат.", "Make the most common requests possible to fill in and send online, and say on the page how they are handed in."),
  31: l("Пријавените проблеми и што е направено да се прикажуваат, без имиња.", "Show reported problems and what was done, without names."),
  32: l("Линкот до станицата за воздух да се замени, а ГИС порталот да се провери.", "Replace the air-station link and check the GIS portal."),
  33: l("Бројот 112 да се додаде на насловната.", "Add the number 112 to the home page."),
  34: l("За секоја измена на буџетот да се објави кратка вест: колку пари, за што и зошто.", "Publish a short post for every budget change: how much money, for what and why."),
}

/** One line of context, each from another finding. */
export const CONTEXT: Record<number, { text: T; source: number }> = {
  7: { text: l('Буџетите за 2022 до 2026, завршните сметки до 2025 и кварталните извештаи до втората четвртина од 2026 се на страниците на општината.', 'Budgets for 2022 to 2026, final accounts up to 2025 and quarterly reports up to the second quarter of 2026 are on the municipality’s pages.'), source: 7 },
}
