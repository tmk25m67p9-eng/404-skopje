import type { T } from '../../town/types'

/**
 * What to ask the municipality about a finding: a request for information it holds, numbered, no opinions.
 * Written for the substantial findings; every other finding gets the generic request built in Record.tsx.
 * Rule: ask only for what a public body can hand over under the free-access law. Do not ask for reasons, motives or promises.
 * Drafted by an unattended run (18 Dec 2026). NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  // added 20 December 2026, not reviewed by a person
  1: a('(1) Кој го одржува сајтот и од кога е овој код во неговите страници; (2) дали општината или одржувачот го забележале и пријавиле; (3) што е преземено за да се отстрани и да не се врати.', '(1) Who maintains the site and since when this code has been in its pages; (2) whether the municipality or the maintainer noticed and reported it; (3) what has been done to remove it and keep it from returning.'),
  2: a('(1) списокот на страниците што во моментот се водени како „Секретар“, „Раководител“ (сектор за комунални работи, градежништво и сообраќај) и „Регулатива ОУ и ДГ“ во менито; (2) постапката по која се додаваат и бришат страници од сајтот.', '(1) the list of the pages currently set up as “Secretary”, “Head” (sector for communal works, building and traffic) and “Regulations for schools and kindergartens” in the menu; (2) the procedure by which pages are added to and removed from the site.'),
  9: a('(1) договорот или упатството за одржување на сајтот gazibaba.gov.mk што одредува кој ги пишува описите на сликите; (2) последниот извештај за пристапност на сајтот, ако постои.', '(1) the contract or instructions for maintaining gazibaba.gov.mk that say who writes the descriptions of pictures; (2) the latest accessibility report on the site, if one exists.'),
  15: a('(1) Буџетот за 2026 и неговите измени во Word или Excel, со кирилица во Уникод фонт; (2) програмата со која се изготвуваат табелите на буџетот и поставките на нејзиниот извоз во PDF.', '(1) the 2026 budget and its revisions in Word or Excel, in Cyrillic with Unicode fonts; (2) the program used to prepare the budget tables and the settings of its export to PDF.'),
  20: a('(1) сите акти со кои листата на информации од јавен карактер е менувана по 27.2.2014; (2) важечката листа, ако е усвоена нова.', '(1) every act by which the list of public information has been changed since 27 Feb 2014; (2) the list in force, if a new one has been adopted.'),
  22: a('(1) записниците од седниците на Советот од 19-та до последната одржана, во електронска форма што се пребарува; (2) датумите на одржување на секоја од тие седници.', '(1) the minutes of the Council sessions from the 19th to the last one held, in searchable electronic form; (2) the date each of those sessions was held.'),
  57: a("1. Каде надвор од институцијата може да се пријави корупција? 2. Кога тоа ќе биде наведено на страницата?", "1. Where outside the institution can corruption be reported? 2. When will the page say so?"),
  58: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
}
