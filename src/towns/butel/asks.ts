import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions. Written for the substantial findings;
 * every other finding gets the generic request built in Record.tsx. Written 18 Dec 2026. NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  // added 20 December 2026, not reviewed by a person
  1: a('(1) Кој го одржува сајтот и од кога е овој код во неговите страници; (2) дали општината или одржувачот го забележале и пријавиле; (3) што е преземено за да се отстрани и да не се врати.', '(1) Who maintains the site and since when this code has been in its pages; (2) whether the municipality or the maintainer noticed and reported it; (3) what has been done to remove it and keep it from returning.'),
  2: a('(1) Кој ги објавил објавите за коцкање со датуми од декември 2026 и преку кој налог или пристап (без имиња на приватни лица); (2) кога е забележано тоа и што е преземено; (3) кога објавите ќе бидат отстранети.', '(1) Who published the gambling posts dated December 2026, and through what account or access (without names of private people); (2) when this was noticed and what has been done; (3) when the posts will be removed.'),
  6: a('(1) Кој го одржува сајтот и од кога е овој код во неговите страници; (2) дали општината или одржувачот го забележале и пријавиле; (3) што е преземено за да се отстрани и да не се врати.', '(1) Who maintains the site and since when this code has been in its pages; (2) whether the municipality or the maintainer noticed and reported it; (3) what has been done to remove it and keep it from returning.'),
  17: a('(1) Кој го одржува изгледот на сајтот и зошто логото на насловната води кон демонстрацискиот сајт на шаблонот; (2) кога ќе биде поправено и кога линкот ќе добие опис.', '(1) Who maintains the site’s design and why the home-page logo leads to the template’s demo site; (2) when it will be fixed and the link given a description.'),
  5: a('(1) Која страница на членот на тимот требало да се отвора од насловната и дали постои; (2) кога страницата била тргната или преместена.', '(1) Which page of the team member the home-page link was meant to open and whether it exists; (2) when the page was removed or moved.'),
  9: a('(1) Службениот гласник на Општина Бутел бр. 15 и 16 од 2025; (2) датотеките за бр. 9, 13 и 18 од 2025; (3) бр. 2 од 2026.', '(1) The official gazette of the Municipality of Butel nos. 15 and 16 of 2025; (2) the files for nos. 9, 13 and 18 of 2025; (3) no. 2 of 2026.'),
  10: a('(1) Службениот гласник на Општина Бутел бр. 1 и бр. 5 од 2026 во документ со текст што може да се пребарува; (2) дали постои оригиналниот документ од кој е направена скенираната верзија.', '(1) The official gazette of the Municipality of Butel nos. 1 and 5 of 2026 as a document with searchable text; (2) whether the original document from which the scan was made exists.'),
  13: a('(1) Буџетот за 2026, усвоениот текст, и годишниот извештај за 2025 во документ со текст во кирилица што може да се пребарува (Word или Excel).', '(1) The 2026 budget, as adopted, and the 2025 annual report as a document with Cyrillic text that can be searched (Word or Excel).'),
  29: a("1. Од кои ставки се пресметани 63% за капитални проекти? 2. Каде е усвоениот буџет за 2026?", "1. Which lines make up the 63% for capital projects? 2. Where is the adopted 2026 budget?"),
  31: a("Записниците од 2., 3. и 4. седница на Советот во овој мандат.", "The minutes of the 2nd, 3rd and 4th Council sessions of this term."),
  32: a("1. Имаат ли сите советници службена е-пошта? 2. Кога ќе се објават адресите?", "1. Do all councillors have an official e-mail address? 2. When will the addresses be published?"),
  34: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
}
