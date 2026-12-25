import type { Contracts } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 22 Dec 2026).
 * The subjects were searched for the Macedonian and Albanian words for web, site, internet, hosting, software, portal, application and IT.
 * NOT reviewed.
 */
export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-22', period: { mk: '2023 до декември 2026', en: '2023 to December 2026' } },
  own: {
    total: 264,
    byYear: { '2023': 60, '2024': 51, '2025': 60, '2026': 93 },
    websiteContracts: 0,
    digital: [],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Договор за веб-страница не најдовме; може да е дел од договор со друг предмет.', en: 'The words in the contract subject were searched. We found no website contract; one may be part of a contract with another subject.' },
    { mk: 'Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен. Измените на договорите што ја зголемуваат вредноста (прочитани на 22 декември 2026) се на страницата „Договори и пари“.', en: 'A contract’s value is not what was paid, and VAT was not checked. Contract amendments that raise the value (read on 22 December 2026) are on the “Contracts and money” page.' },
  ],
}
