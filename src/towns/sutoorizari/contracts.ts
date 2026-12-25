import type { Contracts } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet, hosting, software, portal, application and IT equipment: none matched.
 * Written by an unattended run (piece 11a); NOT reviewed.
 */
export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: '2023 до декември 2026', en: '2023 to December 2026' } },
  own: {
    total: 105,
    byYear: { '2023': 20, '2024': 13, '2025': 47, '2026': 25 },
    websiteContracts: 0,
    digital: [],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Договор за веб-страница не најдовме; може да е дел од договор со друг предмет.', en: 'The words in the contract subject were searched. We found no website contract; one may be part of a contract with another subject.' },
    { mk: 'Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен. Измените на договорите што ја менуваат вредноста (прочитани на 20 декември 2026) се на страницата „Договори и пари“.', en: 'A contract’s value is not what was paid, and VAT was not checked. Contract amendments that change the value (read on 20 December 2026) are on the “Contracts and money” page.' },
  ],
}
