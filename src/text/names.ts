import { matchesNotAfter } from './find'

/**
 * Finds what a sentence refers to by name, so that it stands out from the words and figures around it (decided 23 December 2026):
 *   a document that can be told from others   „Буџетот за 2026“, „Службениот гласник бр. 10 од 2026“, "the 2025 final account"
 *   a law or a rule                           „Законот за слободен пристап“, „Деловникот на Советот“
 *   a page, section, menu, button or list     страницата „Буџет“, the “Contact” page (only the name in the quotation marks;
 *                                             in the text it gets the look of a quotation, see mark.ts)
 * A document spoken of in general („општината објави буџет“) and words quoted for another reason („пребарување на „буџет““) are not names.
 */
const END = '(?![\\p{L}\\d])'
/** A name starts at the start of a word. */
const LETTER = /[\p{L}\d]/u, wordStart = () => LETTER
const DAY = '\\d{1,2}\\.\\s?\\d{1,2}\\.\\s?\\d{4}'
const YEAR = '(?:19|20)\\d{2}(?:[/–-]\\d{2,4})?(?!\\.\\d)'
const YEARS = `${YEAR}(?:(?:, | и | до | или )${YEAR})*(?: година)?`
const NO = 'бр\\.\\s?\\d+(?:/\\d+)?(?:(?:, | и | до )(?:бр\\. ?)?\\d+(?![.\\d]))*'
const KIND = '(?:(?:[Пп]редлог|[Гг]раѓански|[Гг]одиш(?:ен|на|ни)|[Зз]аврш(?:на|ни)|[Кк]вартал(?:ен|ни)|[Сс]лужбени?|[Фф]инансиски|[Уу]своени?)(?:от|та|те|иот)?[ -]+(?:годиш(?:ен|на|ни)(?:от|та|те|иот)? )?)'
const DOC = '(?:[Бб]уџет(?:от|и|ите)?|[Рр]ебаланс(?:от|и|ите)?|[Сс]метк(?:а|ата|и|ите)|[Ии]звешта(?:ј|јот|и|ите)|[Гг]ласни(?:к|кот|ци|ците)|[Зз]аписни(?:к|кот|ци|ците)|[Пп]рограм(?:а|ата|и|ите)|[Пп]лан(?:от|ови|овите)?|[Рр]аспоред(?:от|и|ите)?|[Сс]татут(?:от)?|[Дд]еловник(?:от)?|[Пп]равилник(?:от)?|[Сс]тратегија(?:та)?)'
const OF = '(?: за (?:јавни )?набавки| за работа(?: на (?:училиштето|Советот))?| на (?:Советот|[Оо]пштината|Градот|[Оо]пштина \\p{Lu}\\p{L}+(?: \\p{Lu}\\p{L}+)?))?'
const LAW = '[Зз]акон(?:от)? за (?:слободен пристап(?: до информации(?: од јавен карактер)?)?|користење на податоците од јавниот сектор|основното? образование|средното? образование|заштита на укажувачи(?:те)?|пристапност(?:а)?|локалната самоуправа|заштита на личните податоци|административни(?:те)? службеници|буџетите|јавните набавки|електронските комуникации)'

const DAY_EN = '\\d{1,2} [A-Z][a-z]+ \\d{4}'
const YEARS_EN = `${YEAR}(?:(?:, | and | to | or )${YEAR})*`
const KIND_EN = '(?:(?:[Aa]dopted|[Pp]roposed|[Dd]raft|[Cc]itizens’|[Aa]nnual|[Qq]uarterly|[Oo]fficial|[Ff]inal|[Ww]ork) )*'
const DOC_EN = '(?:[Bb]udgets?|[Rr]ebalances?|[Rr]evisions?|[Aa]ccounts?|[Rr]eports?|[Gg]azettes?|[Mm]inutes|[Pp]rogrammes?|(?:[Pp]rocurement |[Ff]inancial )?[Pp]lans?|[Ss]tatute|[Rr]ules of procedure|[Ss]trategy)'

const NAMED = [
  LAW,
  `${KIND}?${DOC}${OF} (?:${NO}(?: (?:од|за) (?:${DAY}|${YEARS}))?|(?:за|од) (?:${DAY}|${YEARS}))`,
  `${NO} од (?:${DAY}|${YEARS})`,
  'бр\\. ?\\d+(?=:)',
  '(?:Статут|[Сс]татутот) на (?:[Оо]пштината|Градот|[Оо]пштина \\p{Lu}\\p{L}+(?: \\p{Lu}\\p{L}+)?)',
  '(?:Деловник|[Дд]еловникот)(?: за работа)? на Советот',
  '(?:План|[Пп]ланот) за (?:јавни )?набавки',
  '(?:Law on (?:the )?(?:Use of Public Sector Data|Free Access to Public Information|Primary Education|Secondary Education|Protection of Whistleblowers|Accessibility of Websites|Budgets|Local Self-Government)|(?:Free Access|Primary Education|Secondary Education|Whistleblower|Budget|Public Sector Data) Law|[Aa]ccessibility law)',
  `${YEAR} ${KIND_EN}${DOC_EN}`,
  `${KIND_EN}${DOC_EN} (?:no\\. ?\\d+(?:/\\d+)?(?: (?:of|for|from) (?:${DAY_EN}|${YEARS_EN}))?|(?:for|of|from) (?:${DAY_EN}|${YEARS_EN}))`,
  'no\\. ?\\d+(?=:)',
].map((p) => new RegExp(p + (p.endsWith(')') && p.includes('(?=') ? '' : END), 'gu'))

const Q = '[„“][^„“”]{2,90}[“”]'
const LIST = `${Q}(?:(?:, | и | или | and | or |, and |, or )${Q})*`
const PLACE = '(?:(?:[Пп]от)?страниц(?:а|ата|и|ите)|[Дд]ел(?:от|ови|овите)|[Рр]убрик(?:а|ата|и|ите)|[Мм]ени(?:то)?|[Сс]тавк(?:а|ата|и|ите)|[Кк]опче(?:то)?|[Кк]опчиња(?:та)?|[Лл]инк(?:от|ови|овите)?|[Бб]анер(?:от|и|ите)?|[Дд]окумент(?:от|и|ите)?|[Дд]атотека(?:та)?|[Сс]писок(?:от)?|[Фф]ормулар(?:от)?|[Тт]абела(?:та)?|[Пп]равилник(?:от)?|[Оо]длука(?:та)?|[Пп]рограма(?:та)?|[Пп]лан(?:от)?|[Гг]ласник(?:от)?|[Вв]есник)'
const PLACE_EN = '(?:pages?|sections?|menus?|entr(?:y|ies)|items?|buttons?|links?|banners?|documents?|files?|lists?|forms?|tables?)'
const QUOTED = [
  new RegExp(`${PLACE} (?:(?:со наслов|насловен[аи]?|под името) )?(${LIST})`, 'gu'),
  new RegExp(`${PLACE_EN} (?:(?:called|named|titled) )?(${LIST})`, 'giu'),
  new RegExp(`(${LIST}) (?:menu |text )?${PLACE_EN}${END}`, 'gu'),
]

/** In a text about the official gazette every number is an issue of it, so all of them stand out, not only those with a year. */
const ISSUES = new RegExp(`(?:${NO}|nos?\\.\\s?\\d+(?:(?:, | and )(?:no\\. ?)?\\d+(?![.\\d]))*)${END}`, 'gu')

/** Where the names lie in a text, in order and without overlap. */
export function findNames(text: string): [number, number][] {
  const out: [number, number][] = []
  const add = (from: number, to: number) => { if (to > from && !out.some(([a, b]) => from < b && to > a)) out.push([from, to]) }
  for (const r of QUOTED) for (const m of matchesNotAfter(text, r, (m) => (m[0].startsWith(m[1]) ? null : wordStart()))) {
    const at = m.index + m[0].indexOf(m[1])
    for (const q of m[1].matchAll(/[„“]([^„“”]+)[“”]/g)) add(at + q.index! + 1, at + q.index! + 1 + q[1].length)
  }
  for (const r of NAMED) for (const m of matchesNotAfter(text, r, wordStart)) add(m.index, m.index + m[0].length)
  if (/гласни|gazette/i.test(text)) for (const m of matchesNotAfter(text, ISSUES, wordStart)) add(m.index, m.index + m[0].length)
  return out.sort((a, b) => a[0] - b[0])
}
