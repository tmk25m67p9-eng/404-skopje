import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the City's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * The subjects were searched for the Macedonian words for web, internet, hosting, software, portal, application, GIS and IT equipment.
 * Companies appear under the names in the public record. Written by an unattended run (piece 12a); NOT reviewed.
 */
const body: T = { mk: 'Град Скопје', en: 'City of Skopje' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: 'јуни 2021 до декември 2026 (речиси сите од 2023)', en: 'June 2021 to December 2026 (nearly all from 2023)' } },
  own: {
    total: 318,
    byYear: {"2023": 79, "2024": 66, "2025": 86, "2026": 86},
    websiteContracts: 4,
    digital: [
      row("ГИС системи: Дигитална реплика на Град Скопје", "GIS systems: a digital replica of the City of Skopje", "трговија и компјутерски услуги ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН Скопје", '6264921', '7,540,200', '2026-09-10'),
      row("Хостирање на интернет портали", "Hosting of internet portals", "телекомуникациски инжинеринг АКТОН Скопје", '5956447', '2,124,000', '2026-08-10'),
      row("Одржување на ГИС систем и апликации", "Maintenance of the GIS system and applications", "трговија и компјутерски услуги ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН Скопје", '6264921', '2,359,056', '2026-07-28'),
      row("Хостирање на интернет портали", "Hosting of internet portals", "телекомуникациски инжинеринг АКТОН Скопје", '5956447', '944,000', '2025-07-09'),
      row("Хостирање на интернет портали", "Hosting of internet portals", "телекомуникациски инжинеринг АКТОН Скопје", '5956447', '276,403', '2024-03-20'),
      row("Хостирање на интернет портали на Град Скопје", "Hosting of the City of Skopje’s internet portals", "телекомуникациски инжинеринг АКТОН Скопје", '5956447', '573,480', '2023-03-31'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Четири договори за хостирање на интернет портали се најдени (2023 до 2026); договор за изработка на самата веб-страница не најдовме.', en: 'The words in the contract subject were searched. Four contracts for hosting internet portals were found (2023 to 2026); no contract for building the website itself was found.' },
    { mk: 'Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен. Измените на договорите што ја менуваат вредноста (прочитани на 20 декември 2026) се на страницата „Договори и пари“.', en: 'A contract’s value is not the same as what was paid, and VAT was not checked. Contract amendments that change the value (read on 20 December 2026) are on the “Contracts and money” page.' },
    { mk: 'Само договори на самиот Град; јавните претпријатија и установи не се вклучени.', en: 'Only the City’s own contracts; public companies and institutions are not included.' },
  ],
}
