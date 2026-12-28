import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions.
 * Written for the substantial findings; every other finding gets the generic request built in Record.tsx.
 * Rule: ask only for what a public body can hand over under the free-access law. Do not ask for reasons, motives or promises.
 * A finding about several bodies is worded so that each body can answer for itself.
 * Written 6 Dec 2026. NOT yet reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('(1) Буџетот за 2026, предлогот, измените и буџетите за 2025 и 2024 во електронска форма што може да се пребарува (Word или Excel); (2) табелите од буџетот за 2026 во Excel.', '(1) the 2026 budget, its draft and revisions, and the 2025 and 2024 budgets in a searchable electronic form (Word or Excel); (2) the tables of the 2026 budget in Excel.'),
  2: a('(1) завршната сметка за 2025 во електронска форма што може да се пребарува; (2) нејзините табели во Excel.', '(1) the 2025 final account in a searchable electronic form; (2) its tables in Excel.'),
  4: a('(1) службените гласници од 2026 во електронска форма што може да се пребарува, вклучително и страниците што сега се скенирани; (2) акт или упатство за тоа како се подготвуваат гласниците за објавување; (3) која служба ги објавува.', '(1) the 2026 official gazettes in a searchable electronic form, including the pages that are now scans; (2) any rule or guidance on how gazettes are prepared for publishing; (3) which unit publishes them.'),
  15: a('(1) записниците од седниците на Советот одржани од декември 2025 наваму; (2) одредбата според која се водат и објавуваат записниците.', '(1) the minutes of the Council sessions held since December 2025; (2) the provision under which minutes are kept and published.'),
  32: a('(1) актите со кои се определени лицата за заштитено пријавување и за антикорупција; (2) упатството за пријавување; (3) документ во кој се наведени телата надвор од општината на кои може да се пријави, ако постои.', '(1) the acts appointing the persons for protected reporting and anti-corruption; (2) the guidance on reporting; (3) any document naming the bodies outside the municipality that reports can go to.'),
  33: a('(1) актот или планот за известување на жителите при итни случаи; (2) која служба објавува предупредувања на сајтот; (3) предупредувањата објавени во 2026.', '(1) the act or plan for informing residents in emergencies; (2) which unit publishes warnings on the website; (3) the warnings published in 2026.'),
  39: a('(1) измената на Буџетот за 2026 донесена на 13 ноември, со образложението, во форма што може да се пребарува; (2) објавите со кои општината ја соопштила.', '(1) the revision of the 2026 budget adopted on 13 November, with its explanation, in a searchable form; (2) any announcement the municipality made of it.'),
  52: a('(1) која служба или лице го одржува сајтот на установата; (2) договорот за одржување, ако постои; (3) документите што треба да се отворат од линковите на насловната.', '(1) which unit or person maintains the body’s website; (2) the maintenance contract, if there is one; (3) the documents the home-page links should open.'),
  68: a('(1) актот или планот за постапување во итни случаи; (2) која служба или лице објавува информации за итни случаи на сајтот.', '(1) the act or plan for emergencies; (2) which unit or person publishes emergency information on the website.'),
  70: a('(1) актот со кој е определено службено лице за посредување со информации; (2) неговите службен телефон и службена е-пошта.', '(1) the act appointing the information officer; (2) that officer’s official telephone and e-mail.'),
  71: a('(1) листата на информации со кои располага установата, со датум на последната измена.', '(1) the list of information the body holds, with the date it was last changed.'),
  72: a('(1) актот со кој е определено лице за заштитено внатрешно пријавување, ако постои; (2) службениот контакт за пријавување; (3) упатството за постапување по пријави.', '(1) the act appointing a person for protected internal reporting, if there is one; (2) the official contact for reporting; (3) the guidance on handling reports.'),
  73: a('(1) финансискиот план за 2026; (2) завршната сметка за 2025, во форма што може да се пребарува.', '(1) the financial plan for 2026; (2) the final account for 2025, in a searchable form.'),
  81: a('(1) завршната сметка за 2025 во електронска форма што може да се пребарува; (2) нејзините табели во Excel.', '(1) the 2025 final account in a searchable electronic form; (2) its tables in Excel.'),
  82: a('(1) финансиските планови за 2026 и 2025 во електронска форма што може да се пребарува, или во Excel.', '(1) the financial plans for 2026 and 2025 in a searchable electronic form, or in Excel.'),
  83: a('(1) годишната сметка и годишниот финансиски извештај за 2025 во електронска форма што може да се пребарува, или табелите во Excel.', '(1) the 2025 annual account and annual financial report in a searchable electronic form, or the tables in Excel.'),
  99: a("1. Кој ги внесува описите на сликите? 2. Кога сликите до вестите ќе добијат вистински опис?", "1. Who enters the picture descriptions? 2. When will the news pictures get real descriptions?"),
}
