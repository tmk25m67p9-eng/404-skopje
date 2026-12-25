import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions. Written for the substantial findings;
 * every other finding gets the generic request built in Record.tsx. Written 18 Dec 2026. NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('(1) Буџетот за 2026, неговите ребаланси и буџетот за 2025 во електронска форма со текст во кирилица што може да се пребарува (Word или Excel); (2) истите табели во Excel.', '(1) the 2026 budget, its revisions and the 2025 budget in an electronic form with Cyrillic text that can be searched (Word or Excel); (2) the same tables in Excel.'),
  2: a('(1) Завршната сметка за 2025 во електронска форма со текст во кирилица што може да се пребарува; (2) истите табели во Excel.', '(1) the 2025 final account in an electronic form with Cyrillic text that can be searched; (2) the same tables in Excel.'),
  3: a('(1) Изданијата на службениот гласник за 2026 во форма со текст што може да се пребарува; (2) список на издадените броеви на гласникот за 2026 со датуми.', '(1) the 2026 issues of the official gazette in a form with text that can be searched; (2) a list of the gazette numbers issued in 2026 with their dates.'),
  7: a('(1) Кој е одговорен за описите (alt) на сликите и за имињата на линковите на сајтот; (2) календарот на културни настани и организациската шема во текстуална форма.', '(1) who is responsible for the descriptions (alt) of pictures and the names of links on the site; (2) the calendar of cultural events and the organisation chart in text form.'),
  31: a("1. Имаат ли сите советници службена е-пошта? 2. Кога ќе се објават адресите?", "1. Do all councillors have an official e-mail address? 2. When will the addresses be published?"),
  32: a("1. Каде надвор од институцијата може да се пријави корупција? 2. Кога тоа ќе биде наведено на страницата?", "1. Where outside the institution can corruption be reported? 2. When will the page say so?"),
  33: a("Важечкиот список на информации од јавен карактер.", "The current list of public information."),
  34: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
  36: a("Како жител пријавува проблем и колку пријави се примени во 2026?", "How does a resident report a problem, and how many reports were received in 2026?"),
  38: a("1. Каде е објавена веста за измените на буџетот за 2026? 2. Кои ставки се сменети најмногу?", "1. Where were the changes to the 2026 budget announced? 2. Which lines changed most?"),
}
