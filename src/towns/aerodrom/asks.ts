import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions. Written for the substantial findings;
 * every other finding gets the generic request built in Record.tsx. Written 18 Dec 2026. NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  // added 20 December 2026, not reviewed by a person
  19: a('(1) Дали насловната е проверена со читач на екран и кога; (2) кога линкот на грбот ќе добие опис.', '(1) Whether the home page has been checked with a screen reader, and when; (2) when the link on the coat of arms will get a description.'),
  6: a('(1) Буџетот за 2026 и неговите измени (биланс на приходи, биланс на расходи, посебен дел) во електронска форма со текст во кирилица што може да се пребарува (Word или Excel); (2) истите табели во Excel.', '(1) the 2026 budget and its revisions (revenue balance, expenditure balance, special part) in an electronic form with Cyrillic text that can be searched (Word or Excel); (2) the same tables in Excel.'),
  33: a("1. Каде е објавена веста за првиот ребаланс на буџетот за 2026? 2. Кои ставки се сменети најмногу?", "1. Where was the first revision of the 2026 budget announced? 2. Which lines changed most?"),
  34: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
  37: a("1. Колку пријави се примени и решени годинава преку сликата „Пријави проблем!“? 2. Каде може да се види што е направено?", "1. How many reports were received and resolved this year through the picture “Report a problem!”? 2. Where can one see what was done?"),
  38: a("1. Дали материјалите за седниците се јавни? 2. Каде може да се прочитаат без лозинка?", "1. Are the session materials public? 2. Where can they be read without a password?"),
}
