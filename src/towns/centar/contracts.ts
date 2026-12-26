import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 17 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet page, hosting, software, portal, application and GIS.
 * Companies appear under the names in the public record. Contracts for computers and licences are in contracts.json, not repeated here.
 */
const body: T = { mk: 'Општина Центар', en: 'Municipality of Centar' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-17', period: { mk: 'февруари 2023 до декември 2026', en: 'February 2023 to December 2026' } },
  own: {
    total: 280,
    byYear: { '2023': 63, '2024': 67, '2025': 75, '2026': 75 },
    websiteContracts: 1,
    digital: [
      row('Веб-страница за потребите на општината', 'A website for the municipality', 'АЛФАКОМ СОЛУЦИИ', '6904734', '245,000', '2024-07-11'),
      row('Надградба и одржување на ГИС-порталот', 'Upgrade and maintenance of the GIS portal', 'ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН', '6264921', '2,796,600', '2023-12-07'),
      row('Надградба и одржување на ГИС-порталот', 'Upgrade and maintenance of the GIS portal', 'ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН', '6264921', '9,593,400', '2025-02-20'),
      row('Надградба на софтвер за ГИС и тековно одржување', 'Upgrade of the GIS software and running maintenance', 'ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН', '6264921', '6,596,200', '2026-06-19'),
      row('Одржување на хардвер и софтвер', 'Maintenance of hardware and software', 'КЕРНЕЛ ГРОУП', '6157246', '1,494,915', '2024-06-18'),
      row('Одржување на софтвер за архива', 'Maintenance of archive software', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '84,960', '2024-01-22'),
      row('Одржување на софтвер за архива', 'Maintenance of archive software', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '93,456', '2025-01-23'),
      row('Одржување на софтвер за архива', 'Maintenance of archive software', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '113,280', '2026-03-04'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страница може да е дел и од договор со друг предмет.', en: 'The words in each contract’s subject were searched. A website may also be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public companies and institutions are not included.' },
  ],
}
