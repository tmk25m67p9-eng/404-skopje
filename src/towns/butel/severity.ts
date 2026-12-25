import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding the rule rates Substantial
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * DRAFT, 18 Dec 2026: not approved by a person.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: "Скриен текст за коцкање на насловната", en: "Hidden gambling text on the home page" },
    why: { mk: "Сајтот на општината носи реклами и линкови за коцкање што не ги ставила за своите жители, а пребарувачите ги читаат како нејзина содржина.", en: "The municipality’s site carries gambling promotion and links that are not there for its residents, and search engines read them as the municipality’s own." },
    who: { mk: "Секој што го отвора сајтот.", en: "Anyone who opens the site." },
  },
  2: {
    headline: { mk: "Повеќето нови објави се за коцкање", en: "Most new posts are about gambling" },
    why: { mk: "Вистинските известувања на општината се губат меѓу туѓи објави, а посетителот може да се најде на содржина за коцкање под нејзиното име.", en: "The municipality’s real notices are lost among posts from someone else, and a visitor can end up on gambling content under its name." },
    who: { mk: "Секој што го отвора сајтот.", en: "Anyone who opens the site." },
  },
  6: {
    headline: { mk: "Страниците носат туѓ код чие дејство не е познато", en: "The pages carry outside code whose effect is not known" },
    why: { mk: "Код од надворешни адреси се вчитува во прелистувачот на посетителот, а на iPhone и iPad страницата може да биде покриена. Што прават тие скрипти не е проверено.", en: "Code from outside addresses loads in the visitor’s browser, and on iPhone and iPad the page can be covered. What those scripts do has not been checked." },
    who: { mk: "Секој што го отвора сајтот.", en: "Anyone who opens the site." },
  },
  17: {
    headline: { mk: "Слика-линк на насловната нема име за читачите на екран", en: "A picture link on the home page has no name for a screen reader" },
    why: { mk: "Кој користи читач на екран слуша само „линк“, без да дознае каде води, па мора да ја отвори за да провери.", en: "Someone using a screen reader hears only “link”, without learning where it leads, and has to open it to find out." },
    who: { mk: "Слепи и слабовидни жители.", en: "Blind and low-vision residents." },
  },
  5: {
    headline: { mk: 'Линковите на насловната до советниците водат до непостоечки страници', en: 'The home-page links to the councillors lead to missing pages' },
    why: { mk: 'Насловната е првото место каде жителот бара информација. Линк што се отвора во „не е пронајдено“ го запира жителот токму таму, без да му каже каде да продолжи.', en: 'The home page is the first place a resident looks. A link that opens “not found” stops the resident right there, without saying where to go next.' },
    who: { mk: 'Секој што ќе се обиде да го отвори линкот.', en: 'Anyone who tries to open the link.' },
  },
  9: {
    headline: { mk: 'Во службениот гласник за 2025 недостасуваат броеви', en: 'Numbers are missing from the 2025 official gazette' },
    why: { mk: 'Службениот гласник е местото каде се објавуваат одлуките што важат за жителите. Кога број недостасува или отвора друг број, жителот не може да прочита што било одлучено.', en: 'The official gazette is where the decisions that apply to residents are published. When a number is missing or opens another number, a resident cannot read what was decided.' },
    who: { mk: 'Секој жител или фирма на кои им важат одлуките на советот.', en: 'Any resident or business to whom the council’s decisions apply.' },
  },
  10: {
    headline: { mk: 'Службениот гласник за 2026 е делумно скениран и не се пребарува', en: 'The 2026 official gazette is partly a scan that cannot be searched' },
    why: { mk: 'Во гласникот се објавуваат одлуките што важат за жителите. Кога страниците се слики без текст, пребарувањето не ги наоѓа и читачот на екран не може да ги прочита.', en: 'The gazette publishes the decisions that apply to residents. When pages are pictures without text, a search does not find them and a screen reader cannot read them.' },
    who: { mk: 'Секој што бара одлука во гласникот, особено луѓето со оштетен вид.', en: 'Anyone looking for a decision in the gazette, especially people with low vision.' },
  },
  13: {
    headline: { mk: 'Буџетот за 2026 и извештајот за 2025 не се пребаруваат целосно', en: 'The 2026 budget and the 2025 annual report cannot be fully searched' },
    why: { mk: 'Годишниот извештај и буџетот кажуваат колку пари има општината и за што се трошат. Кога текстот е со латинични кодови, пребарувањето со кирилица не ги наоѓа зборовите.', en: 'The annual report and the budget say how much money the municipality has and what it is spent on. When the text is stored as Latin codes, a search in Cyrillic does not find the words.' },
    who: { mk: 'Секој жител што бара податок за парите на општината.', en: 'Any resident looking for a figure about the municipality’s money.' },
  },
  29: {
    headline: { mk: "Веста и датотеката со буџетот не се согласуваат", en: "The news post and the budget file do not agree" },
    why: { mk: "Од веста испаѓа дека повеќето пари одат за градење, а според датотеката најмногу одат за плати.", en: "The post suggests most of the money goes to building, while in the file most goes to pay." },
    who: { mk: "Сите жители на Бутел.", en: "Everyone who lives in Butel." },
  },
  31: {
    headline: { mk: "Записници од седници недостигаат", en: "Minutes of council sessions are missing" },
    why: { mk: "Без записник, жителот не може да види што е кажано и како е гласано на тие седници.", en: "Without minutes, a resident cannot see what was said and how the votes went at those sessions." },
    who: { mk: "Жителите што го следат Советот.", en: "Residents who follow the Council." },
  },
  32: {
    headline: { mk: "Советниците немаат објавена службена е-пошта", en: "Councillors have no published official e-mail" },
    why: { mk: "Советниците ги застапуваат жителите. Без службена адреса, жителот нема каде да им пише.", en: "Councillors represent residents. Without an official address, a resident has nowhere to write to them." },
    who: { mk: "Жителите што сакаат да му пишат на советник.", en: "Residents who want to write to a councillor." },
  },
  34: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
}
