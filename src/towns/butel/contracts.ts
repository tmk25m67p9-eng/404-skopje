import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet, hosting, software, portal, application, GIS, IT equipment and antivirus.
 * Companies appear under the names in the public record. Written by an unattended run, NOT reviewed.
 * The portal's list of contract amendments was read on 20 Dec 2026 (amendments.json, shown on the money page).
 */
const body: T = { mk: 'Општина Бутел', en: 'Municipality of Butel' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: 'април 2023 до декември 2026', en: 'April 2023 to December 2026' } },
  own: {
    total: 177,
    byYear: { '2023': 35, '2024': 40, '2025': 71, '2026': 31 },
    websiteContracts: 0,
    digital: [
      row('Набавка на фиксна телефонија и интернет (за период од две години 2023-2025)', 'Fixed telephone and internet for two years (2023–2025)', 'Македонски Телеком Акционерско друштво за електронски комуникации', '5168660', '1,770,000', '2023-09-12'),
      row('Набавка на информатичка опрема', 'Purchase of IT equipment', 'АРЕНА ЕЛЕКТРОНИКС', '6626793', '1,416,000', '2024-12-11'),
      row('Набавка на фиксна телефонија и интернет', 'Fixed telephone and internet', 'Македонски Телеком Акционерско друштво за електронски комуникации', '5168660', '2,124,000', '2025-05-19'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страница може да е дел и од договор со друг предмет; не најдовме договор со предмет веб-страница.', en: 'The words in each contract’s subject were searched. A website can also be part of a contract with another subject; we found no contract whose subject is a website.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public companies and institutions are not included.' },
  ],
}
