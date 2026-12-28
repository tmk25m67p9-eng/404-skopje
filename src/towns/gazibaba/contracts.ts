import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026 and again on 28 Dec 2026).
 * The municipality's website footer says the site was developed by Sigmoid DOO; no contract in the portal names the main website itself, but five
 * contracts with that company are for digital platforms (the local-economy platform, an energy platform, the Invest in MGB portal, a business survey).
 * Companies appear under the names in the public record. Drafted by an unattended run; NOT reviewed by a person.
 */
const body: T = { mk: 'Општина Гази Баба', en: 'Municipality of Gazi Baba' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-28', period: { mk: 'февруари 2023 до декември 2026', en: 'February 2023 to December 2026' } },
  own: {
    total: 303,
    byYear: { '2023': 70, '2024': 87, '2025': 84, '2026': 62 },
    websiteContracts: 2,
    digital: [
      row('ОГБ Паблик 24 часа - дигитална веб платформа со мобилна апликација', 'OGB Public 24 hours: a digital web platform with a mobile app', 'ЕДУСОФТ', '5122473', '599,548', '2023-10-30'),
      row('Изработка на дигитална платформа за локална берза на човечки капитал', 'A digital platform for a local labour exchange', 'СИГМОИД', '7278861', '309,750', '2023-07-11'),
      row('Надградба и редизајн на порталот Invest in MGB', 'Upgrade and redesign of the Invest in MGB portal', 'СИГМОИД', '7278861', '304,500', '2024-08-23'),
      row('Дигитална платформа за евиденција на трошоците за енергија', 'A digital platform recording the municipality’s energy costs', 'СИГМОИД', '7278861', '525,000', '2024-10-25'),
      row('Одржување на дигиталната платформа „Локална економија“', 'Maintenance of the “Local economy” digital platform', 'СИГМОИД', '7278861', '99,999', '2025-12-23'),
      row('Анкетно испитување на деловното опкружување', 'A survey of the business environment', 'СИГМОИД', '7278861', '119,999', '2025-12-23'),
      row('Надградба и одржување на ArcGIS софтвер', 'Upgrade and maintenance of ArcGIS software', 'ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН', '6264921', '1,451,400', '2023-12-28'),
      row('Надградба и одржување на ArcGIS софтвер', 'Upgrade and maintenance of ArcGIS software', 'ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН', '6264921', '1,451,400', '2026-12-10'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страницата може да е дел од договор со друг предмет.', en: 'The words in each contract’s subject were searched. The website may be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public companies and institutions are not included.' },
  ],
}
