import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * Drafted by an unattended run on 18 Dec 2026 by docs/WRITING-GUIDE.mk.md; NOT approved by a person.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Листата на информации од јавен карактер е од 2023 и е скенирана', en: 'The list of public information is from 2023, and a scan' },
    why: { mk: 'Листата кажува какви информации општината држи и што можете да побарате. Датотеката е скенирана, на три страници, без текст што може да се пребара, па со збор не може да се најде што има, а читач на екран не добива ништо. На печатот стои 3 ноември 2023, а законот бара листата да се одржува ажурна.', en: 'The list says what information the municipality holds and what you can ask for. The file is a three-page scan with no text that can be searched, so nothing in it can be found by a word and a screen reader gets nothing. Its stamp says 3 November 2023, and the law asks for the list to be kept up to date.' },
    who: { mk: 'Секој што сака да побара информација, особено слепите и слабовидните.', en: 'Anyone who wants to ask for information, blind and low-vision residents above all.' },
  },
  27: {
    headline: { mk: '44 од 50 страници на буџетот не се пребаруваат на кирилица', en: '44 of 50 pages of the budget cannot be searched in Cyrillic' },
    why: { mk: 'Жител што го пребарува буџетот на македонски не го наоѓа најголемиот дел од него: на екранот гледа кирилица, но во запишаниот текст „приходи“ ги нема, има „PRIHODI“, а наместо буквата Ш стои знакот „[“. Читач на екран за македонски не го чита правилно. Од 50 страници, 44 се со латинични кодови, вклучително и табелите за приходите и расходите.', en: 'A resident who searches the budget in Macedonian does not find most of it: the page shows Cyrillic, but in the stored text “приходи” (revenue) is not there, “PRIHODI” is, and in place of the letter Ш stands the sign “[”. A screen reader for Macedonian does not read it correctly. Of 50 pages, 44 are stored as Latin codes, among them the tables of revenue and spending.' },
    who: { mk: 'Секој што сака да знае каде одат парите, особено слепите и слабовидните.', en: 'Anyone who wants to know where the money goes, blind and low-vision residents above all.' },
  },
  28: {
    headline: { mk: '84 од 93 страници на завршната сметка не се пребаруваат на кирилица', en: '84 of 93 pages of the final account cannot be searched in Cyrillic' },
    why: { mk: 'Завршната сметка кажува како е потрошен буџетот. На 84 од 93 страници текстот е со латинични кодови, па износ или назив не може да се пронајде со македонски збор, а читач на екран не го чита правилно.', en: 'The final account says how the budget was spent. On 84 of 93 pages the text is stored as Latin codes, so an amount or a name cannot be found with a Macedonian word, and a screen reader does not read it correctly.' },
    who: { mk: 'Даночните обврзници, новинарите, советниците и слепите и слабовидните.', en: 'Taxpayers, journalists, councillors, and blind and low-vision residents.' },
  },
  30: {
    headline: { mk: '565 страници од гласниците за 2026 не се пребаруваат на кирилица', en: '565 pages of the 2026 gazettes cannot be searched in Cyrillic' },
    why: { mk: 'Службениот гласник е местото каде одлуките стануваат важечки. Пет од 12-те броја за 2026 имаат страници само со латинични кодови, вкупно 565 од 1.161, меѓу нив табелите на двата ребаланса на буџетот. Збор на македонски не ги наоѓа, а читач на екран не ги чита правилно.', en: 'The official gazette is where decisions come into force. Five of the 12 issues for 2026 have pages stored only as Latin codes, 565 of 1,161 in all, among them the tables of both budget rebalances. A word in Macedonian does not find them, and a screen reader does not read them correctly.' },
    who: { mk: 'Секој што сака да знае што е одлучено, особено слепите и слабовидните.', en: 'Everyone who wants to know what was decided, blind and low-vision residents above all.' },
  },
  8: {
    headline: { mk: 'Нема службен гласник број 6 од 2026', en: 'No official gazette number 6 of 2026' },
    why: { mk: 'Службениот гласник е местото каде одлуките стануваат важечки. Страницата ги нуди броевите 1 до 5 и 7 до 13, а број 6 го нема, така што не може да се знае што е објавено меѓу 28.5. и 19.6.2026. Можно е бројот да не е издаден, но страницата тоа не го објаснува.', en: 'The official gazette is where decisions come into force. The page offers numbers 1 to 5 and 7 to 13 and has no number 6, so what was published between 28 May and 19 Jun 2026 cannot be known. The number may not have been issued, but the page does not explain it.' },
    who: { mk: 'Секој што сака да знае што е одлучено.', en: 'Everyone who wants to know what was decided.' },
  },
  9: {
    headline: { mk: 'Страницата за укажувачи не наведува надворешен орган', en: 'The whistleblower page names no outside body' },
    why: { mk: 'Кој сака да пријави нарушување во општината треба да знае кому може да се обрати и надвор од неа. Страницата го наведува само овластеното лице во самата општина. Некој што не му верува на својот работодавец или на својата општина мора сам да ги пронајде надворешните органи во поставениот закон.', en: 'Someone who wants to report wrongdoing in the municipality needs to know whom they can turn to outside it. The page names only the authorised person inside the municipality. A person who does not trust their employer or their municipality has to find the outside bodies in the linked law.' },
    who: { mk: 'Вработените и жителите што имаат што да пријават.', en: 'Employees and residents who have something to report.' },
  },
  12: {
    headline: { mk: 'Слики и линкови-слики без опис', en: 'Pictures and picture links without a description' },
    why: { mk: 'Слепите и слабовидните сајтот го читаат со читач на екран. На насловната 13 од 15 линкувани слики немаат опис, па читачот на екран наидува на линк без име. Покрај секоја од нив има текстуален линк, така што страницата до која води сè уште може да се отвори. Слика без опис што носи информација не им кажува ништо.', en: 'Blind and low-vision residents read the site with a screen reader. On the home page 13 of 15 linked pictures have no description, so a screen reader meets a link with no name. Each has a text link beside it, so the page it leads to can still be reached. A picture that carries information and has no description tells them nothing.' },
    who: { mk: 'Слепите и слабовидните жители.', en: 'Blind and low-vision residents.' },
  },
  25: {
    headline: { mk: 'На насловната нема 112', en: 'No 112 on the home page' },
    why: { mk: 'Во итен случај жител што го отвора сајтот на општината бара број и упатство. На насловната нема број 112 ниту дел за предупредувања, а страницата „Контакт“ има други броеви, но не и 112.', en: 'In an emergency a resident who opens the municipality’s site looks for a number and an instruction. The home page shows no 112 and has no section for warnings, and the “Contact” page lists other numbers but not 112.' },
    who: { mk: 'Секој жител, особено во итен случај.', en: 'Every resident, above all in an emergency.' },
  },
  40: {
    headline: { mk: "Записници од седниците на Советот не најдовме", en: "No minutes of the Council’s sessions were found" },
    why: { mk: "Без записник, жителот не може да види што е кажано и како гласал секој советник.", en: "Without minutes, a resident cannot see what was said and how each councillor voted." },
    who: { mk: "Жителите што го следат Советот.", en: "Residents who follow the Council." },
  },
  41: {
    headline: { mk: "Е-адресите на советниците се само на насловната", en: "Councillors’ e-mails are only on the home page" },
    why: { mk: "Кој ги бара адресите на страницата за Советот или на „Контакти на вработени“, не ги наоѓа, иако се на насловната.", en: "Someone who looks for the addresses on the Council page or the staff contacts page does not find them, although they are on the home page." },
    who: { mk: "Жителите што сакаат да му пишат на советник.", en: "Residents who want to write to a councillor." },
  },
  42: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
}
