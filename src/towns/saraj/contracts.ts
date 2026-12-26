import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet, hosting, software, portal, application, GIS and IT equipment.
 * Companies appear under the names in the public record. Written by an unattended run (piece 10a); NOT reviewed.
 */
const body: T = { mk: 'Општина Сарај', en: 'Municipality of Saraj' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: 'март 2023 до октомври 2026', en: 'March 2023 to October 2026' } },
  own: {
    total: 91,
    byYear: { '2023': 23, '2024': 28, '2025': 20, '2026': 20 },
    websiteContracts: 0,
    digital: [
      row('Информатичка опрема', 'IT equipment', 'АДВАНС МЕДИЈА', '6361684', '528,255', '2026-06-23'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Договор за веб-страница не најдовме; може да е дел од договор со друг предмет.', en: 'The words in the contract subject were searched. We found no website contract; one may be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен. Измените на договорите што ја менуваат вредноста (прочитани на 20 декември 2026) се на страницата „Договори и пари“.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked. Contract amendments that change the value (read on 20 December 2026) are on the “Contracts and money” page.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public companies and institutions are not included.' },
  ],
}
