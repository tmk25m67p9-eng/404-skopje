import type { T } from '../../town/types'

/**
 * What to ask the municipality about a finding: a request for information it holds, numbered, no opinions.
 * Written for the substantial findings; every other finding gets the generic request built in Record.tsx.
 * Rule: ask only for what a public body can hand over under the free-access law. Do not ask for reasons, motives or promises.
 * Drafted by an unattended run on 18 Dec 2026. NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('(1) важечката листа на информации од јавен карактер во формат со текст што може да се пребара; (2) датумот на нејзиното последно ажурирање; (3) страницата на која е објавена.', '(1) the current list of public information in a format with searchable text; (2) the date it was last updated; (3) the page it is published on.'),
  27: a('(1) буџетот за 2026 и двата ребаланса во Word или Excel, со кирилица во Уникод фонт; (2) програмата со која е изготвен PDF-документот, ако тоа е запишано.', '(1) the 2026 budget and both rebalances as Word or Excel files, in Cyrillic with Unicode fonts; (2) the software the PDF was produced with, if recorded.'),
  28: a('(1) завршната сметка за 2025 во Word или Excel, со кирилица во Уникод фонт; (2) која служба ја подготвува и со која програма.', '(1) the 2025 final account as a Word or Excel file, in Cyrillic with Unicode fonts; (2) which unit prepares it and with which program.'),
  30: a('(1) службените гласници бр. 2, 3, 5, 10 и 13 од 2026 во електронска форма со кирилица во Уникод фонт; (2) која служба ги објавува гласниците.', '(1) Official Gazettes nos. 2, 3, 5, 10 and 13 of 2026 in electronic form in Cyrillic with Unicode fonts; (2) which unit publishes the gazettes.'),
  8: a('(1) дали е издаден Службен гласник број 6 од 2026, а ако е, во електронска форма што може да се пребара; (2) датумот на неговото објавување.', '(1) whether Official Gazette number 6 of 2026 was issued and, if so, in a searchable electronic form; (2) the date it was published.'),
  9: a('(1) решението со кое е определено лицето за заштитено внатрешно и надворешно пријавување; (2) упатството за пријавување; (3) документ во кој се наведени телата надвор од општината на кои може да се пријави, ако постои.', '(1) the decision appointing the person for protected internal and external reporting; (2) the guide to reporting; (3) a document that names the bodies outside the municipality a report can go to, if one exists.'),
  12: a('(1) која служба го одржува сајтот на општината; (2) дали постои план или рок сликите да добијат опис за читачи на екран; (3) договорот за одржување на сајтот, ако постои.', '(1) which unit maintains the municipality’s website; (2) any plan or deadline for giving the pictures a description for screen readers; (3) the contract for maintaining the site, if one exists.'),
  25: a('(1) актот или планот за известување на жителите при итни случаи; (2) која служба објавува предупредувања на сајтот; (3) предупредувањата објавени во 2026.', '(1) the act or plan for informing residents in emergencies; (2) which unit publishes warnings on the website; (3) the warnings published in 2026.'),
  40: a("Записниците од седниците на Советот во 2026 година.", "The minutes of the Council’s sessions in 2026."),
  41: a("1. Ќе се додадат ли адресите на советниците на страницата за Советот и на „Контакти на вработени“? 2. Кога?", "1. Will the councillors’ addresses be added to the Council page and the staff contacts page? 2. When?"),
  42: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
}
