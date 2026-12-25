import type { T } from '../../town/types'

/**
 * What to ask about a finding: a request for information the body holds, numbered, no opinions. Written for the substantial findings;
 * every other finding gets the generic request built in Record.tsx. Written 20 Dec 2026. NOT reviewed by a person.
 */
const a = (mk: string, en: string): T => ({ mk, en })

export const ASKS: Record<number, T> = {
  1: a('1. Дали општината знае за блокот со линкови сместен во изворниот код на насловната? 2. Кога е додаден и од кого (која служба или давател на услуга)? 3. Дали е отстранет, и кога?', '1. Is the municipality aware of the block of links in the home page’s source code? 2. When was it added, and by whom (which unit or service provider)? 3. Has it been removed, and when?'),
  12: a('Буџетот за 2026, ребалансот, завршната сметка за 2025 и годишниот извештај за 2025 во документ со текст на кирилица што може да се пребарува (Word или Excel, или PDF направен од оригиналот).', 'The 2026 budget, its revision, the 2025 final account and the 2025 annual report as a document with searchable Cyrillic text (Word or Excel, or a PDF made from the original).'),
  13: a('1. Последниот преглед или проверка на пристапноста на сајтот, ако постои. 2. Кој го одржува сајтот и кога сликите-линкови на насловната ќе добијат опис?', '1. The latest accessibility review or test of the website, if there is one. 2. Who maintains the site, and when will the picture links on the home page get a description?'),
  16: a('1. Дали општината знае за скриптата во страниците што вчитува код од надворешна адреса? 2. Од кога е таму и кој го одржува сајтот? 3. Дали случајот е пријавен, што е преземено за да се отстрани и да не се врати, и дали се проверени податоците што жителите ги внесуваат во формуларите?', '1. Is the municipality aware of the script in its pages that loads code from an outside address? 2. Since when has it been there, and who maintains the site? 3. Was the case reported, what has been done to remove it and keep it from returning, and has the data residents enter in the forms been checked?'),
  8: a('1. Дали се водат записници од седниците на Советот? 2. Каде се објавуваат? 3. Кои се записниците од седниците во 2025 и 2026?', '1. Are minutes of Council sessions kept? 2. Where are they published? 3. What are the minutes of the sessions in 2025 and 2026?'),
  28: a("1. Кое е овластеното лице за заштитено пријавување во секое училиште? 2. Кога контактите ќе се објават?", "1. Who is the authorised person for protected reporting at each school? 2. When will the contacts be published?"),
  32: a("1. Каде сега се објавуваат мерењата од станицата за воздух? 2. Дали ГИС порталот е отворен за сите?", "1. Where are the air station’s measurements published now? 2. Is the GIS portal open to everyone?"),
  34: a("1. Каде е објавена веста за измените на буџетот за 2026? 2. Кои ставки се сменети најмногу?", "1. Where were the changes to the 2026 budget announced? 2. Which lines changed most?"),
}
