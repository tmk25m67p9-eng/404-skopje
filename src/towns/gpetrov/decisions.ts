/**
 * The decisions printed in Official Gazette 12/2026 of the Municipality of Gjorče Petrov (dated 30 October 2026 on its first page, put on the site on 5 November 2026;
 * searchable PDF, Cyrillic on every page, read 18 Dec 2026). The titles are those of the gazette's table of contents; the plain sentences are ours. The gazette gives no
 * votes and no session number, so none is written. No private individuals' names are copied. Drafted by an unattended run; not approved.
 */
import type { Decision } from '../../town/types'

export const GAZETTE_12 = 'https://opstinagpetrov.gov.mk/wp-content/uploads/sovet/sluzben_glasnik/2026/sgbr12_2026.pdf'
export const DECISIONS: Decision[] = [
  { n: 1, topic: 'other', title: 'Одлука за давање согласност на Годишен план за изменување на Годишниот план за вработување на Општина Ѓорче Петров за 2026 година',
    plain: { mk: 'Дадена е согласност за измена на годишниот план за вработување на општината за 2026.', en: 'Consent was given to a change in the municipality’s annual employment plan for 2026.' } },
  { n: 2, topic: 'money', title: 'Одлука за прифаќање донација',
    plain: { mk: 'Општината прифати донација. Гласникот во содржината не кажува од кого и колку.', en: 'The municipality accepted a donation. The gazette’s contents do not say from whom or how much.' } },
  { n: 3, topic: 'kids', title: 'Одлука за формирање Општински совет за превенција на детско престапништво во Општина Ѓорче Петров – Скопје',
    plain: { mk: 'Формиран е општински совет за превенција на детско престапништво.', en: 'A municipal council for preventing juvenile offending was set up.' },
    you: { mk: 'Ако имате дете или работите со деца.', en: 'If you have a child or work with children.' } },
  { n: 4, topic: 'money', title: 'Одлука за измена на распоред на средства на Буџетот на Општина Ѓорче Петров за 2026 година',
    plain: { mk: 'Променет е распоредот на средствата во буџетот за 2026.', en: 'How money is divided within the 2026 budget was changed.' } },
  { n: 5, topic: 'money', title: 'Одлука за утврдување на висината и начинот на плаќање на надоместокот за поставување на инсталации во трупот на патот, во патниот и заштитниот појас, улиците со тротоари и другите јавни површини на територијата на Општина Ѓорче Петров',
    plain: { mk: 'Определено е колку и како се плаќа надоместокот за поставување инсталации (цевки, кабли) под и покрај улици и на јавни површини.', en: 'It was set how much, and how, the fee is paid for laying installations (pipes, cables) under and beside streets and on public land.' } },
  { n: 6, topic: 'kids', title: 'Одлука за давање согласност на ООУ „Тихомир Милошевски“ за инсталирање на уред од АЕК',
    plain: { mk: 'Училиштето „Тихомир Милошевски“ доби согласност да инсталира уред од Агенцијата за електронски комуникации.', en: 'The “Tihomir Miloševski” school received consent to install a device from the Agency for Electronic Communications.' } },
  { n: 7, topic: 'kids', title: 'Одлука за давање согласност на ООУ „Мирче Ацев“ за поставување вендинг машини',
    plain: { mk: 'Училиштето „Мирче Ацев“ доби согласност да постави вендинг машини.', en: 'The “Mirče Acev” school received consent to put up vending machines.' } },
  { n: 8, topic: 'planning', title: 'Одлука за сопствено учество и одобрување на финансиски средства на Општина Ѓорче Петров за реализација на Проектот „Изградба на атмосферска и фекална канализација за потребите на населбата во ДУП СЗ 03 (Ново Село) фаза I“',
    plain: { mk: 'Општината одобри свои пари за првата фаза од канализацијата за населбата во ДУП СЗ 03 (Ново Село).', en: 'The municipality approved its own money for the first stage of the sewers for the neighbourhood in DUP SZ 03 (Novo Selo).' },
    you: { mk: 'Ако живеете во Ново Село.', en: 'If you live in Novo Selo.' } },
  { n: 9, topic: 'planning', title: 'Одлука за воспоставување меѓуопштинска соработка меѓу Општина Ѓорче Петров и Град Скопје за реализација на активности и зафати за изградба, реконструкција, санација и/или асфалтирање на улици на територијата на Општина Ѓорче Петров',
    plain: { mk: 'Општината и Градот Скопје ќе соработуваат на изградба, санација и асфалтирање на улици во општината.', en: 'The municipality and the City of Skopje will work together on building, repairing and asphalting streets in the municipality.' } },
]
