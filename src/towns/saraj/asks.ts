import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions.
 * Written for the substantial findings. Rule: ask only for what a public body can hand over under the free-access law.
 * Written 18 Dec 2026 (piece 10a). NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('(1) Буџетите за 2023 и 2024 во електронска форма што може да се пребарува (Word или Excel); (2) буџетскиот календар во истата форма.', '(1) the 2023 and 2024 budgets in a searchable electronic form (Word or Excel); (2) the budget calendar in the same form.'),
  2: a('(1) завршната сметка за 2024 во електронска форма што може да се пребарува; (2) нејзините табели во Excel.', '(1) the 2024 final account in a searchable electronic form; (2) its tables in Excel.'),
  3: a('(1) буџетот за 2025 и буџетот за 2026 како што се донесени, со датумот на одлуката и бројот на службениот гласник; (2) адресата на сајтот каде се објавени.', '(1) the 2025 budget and the 2026 budget as adopted, with the date of the decision and the gazette number; (2) the address on the site where they are published.'),
  19: a('(1) последниот преглед или проверка на пристапноста на сајтот, ако постои; (2) кој го одржува сајтот и како може да се пријави пречка.', '(1) the latest accessibility review or test of the website, if there is one; (2) who maintains the site and how a barrier can be reported.'),
  16: a('(1) актот или планот според кој општината ги известува жителите во итни случаи; (2) каде на сајтот се објавуваат предупредувањата.', '(1) the act or plan by which the municipality warns residents in an emergency; (2) where on the site warnings are published.'),
  32: a("1. Каде надвор од институцијата може да се пријави корупција? 2. Кога тоа ќе биде наведено на страницата?", "1. Where outside the institution can corruption be reported? 2. When will the page say so?"),
  33: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
}
