import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions.
 * Written for the substantial findings. Rule: ask only for what a public body can hand over under the free-access law.
 * Written 18 Dec 2026 (piece 12a). NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('(1) Буџетот за 2025 и 2026 и изменувањата на буџетот за 2026 во електронска форма што може да се пребарува (Word или Excel); (2) табелите со програмите и потрошувачката во Excel.', '(1) the 2025 and 2026 budgets and the 2026 amendments in a searchable electronic form (Word or Excel); (2) the tables of programmes and spending in Excel.'),
  2: a('(1) Годишната сметка за 2025 во електронска форма што може да се пребарува; (2) нејзините табели во Excel.', '(1) the 2025 annual account in a searchable electronic form; (2) its tables in Excel.'),
  6: a('(1) актот или планот според кој Градот ги известува жителите во итни случаи; (2) каде на сајтот се објавуваат предупредувањата.', '(1) the act or plan by which the City warns residents in emergencies; (2) where on the site warnings are published.'),
  7: a('(1) каде жител што чита на македонски може да пријави проблем на улица или во јавен простор; (2) колку пријави се примени оваа година и колку се решени.', '(1) where a resident reading in Macedonian can report a street or public-space problem; (2) how many reports were received this year and how many were resolved.'),
  9: a('(1) каде е објавена информацијата за Младинската картичка; (2) кој го одржува списокот на линкови на насловната.', '(1) where the information on the Youth Card is published; (2) who maintains the list of links on the home page.'),
  10: a('(1) последниот преглед или проверка на пристапноста на сајтот, ако постои; (2) кој го одржува сајтот и како може да се пријави пречка.', '(1) the latest accessibility review or test of the site, if there is one; (2) who maintains the site and how a barrier can be reported.'),
  21: a("1. Кое е службеното лице за информации, со телефон и е-пошта? 2. Важечкиот список на информации.", "1. Who is the information officer, with telephone and e-mail? 2. The current list of the information held."),
  22: a("1. Каде надвор од институцијата може да се пријави корупција? 2. Кога тоа ќе биде наведено на страницата?", "1. Where outside the institution can corruption be reported? 2. When will the page say so?"),
  23: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
}
