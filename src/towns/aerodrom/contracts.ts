import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet, hosting, software, portal, application, GIS, IT and antivirus.
 * Companies appear under the names in the public record. Written by an unattended run, NOT reviewed.
 * The portal's list of contract amendments was read on 20 Dec 2026 (amendments.json, shown on the money page).
 */
const body: T = { mk: 'Општина Аеродром', en: 'Municipality of Aerodrom' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: 'февруари 2023 до декември 2026', en: 'February 2023 to December 2026' } },
  own: {
    total: 208,
    byYear: {"2026": 47, "2025": 56, "2024": 52, "2023": 53},
    websiteContracts: 3,
    digital: [
    row('Набавка на интернет пристап до електронска база на податоци – закони, подзаконски акти за потребите на Општина Аеродром', 'Internet access to laws, regulations and case law', 'консултантски услуги АЦТ!- Скопје', '6355501', '295', '2023-03-13'),
    row('Набавка на антивирусни програми за потребите на Општина Аеродром', 'Antivirus programs for the municipality', 'Трговско друштво за производство, промет и услуги КАБТЕЛ Ско', '5524237', '157.426', '2023-11-03'),
    row('Набавка на интернет услуги за потребите на Општина Аеродром и hosting на web страницата на Општина Аеродром', 'Internet services and hosting of the municipality’s web page', 'телекомуникации и услуги НЕОТЕЛ АД увоз-извоз Скопје', '5888816', '379.488', '2023-12-11'),
    row('Набавка на интернет пристап до Закони, подзаконски акти и судска пракса за потребите на Општина Аеродром', 'Internet access to laws, regulations and case law', 'консултантски услуги АЦТ!- Скопје', '6355501', '72.570', '2024-03-12'),
    row('Набавка на антивирусни програми за потребите на Општина Аеродром', 'Antivirus programs for the municipality', 'Трговско друштво за производство, промет и услуги КАБТЕЛ Ско', '5524237', '155.925', '2024-11-19'),
    row('Набавка на интернет услуги за потребите на Општина Аеродром и hosting на web страницата на Општина Аеродром', 'Internet services and hosting of the municipality’s web page', 'телекомуникации и услуги НЕОТЕЛ АД увоз-извоз Скопје', '5888816', '382.320', '2024-12-11'),
    row('Интернет пристап до Закони, подзаконски акти и судска пракса за потребите на Општина Аеродром', 'Internet access to laws, regulations and case law', 'консултантски услуги АЦТ!- Скопје', '6355501', '67.142', '2025-03-12'),
    row('Набавка на антивирусни програми за потребите на Општина Аеродром', 'Antivirus programs for the municipality', 'Трговско друштво за производство, промет и услуги КАБТЕЛ Ско', '5524237', '157.080', '2025-11-04'),
    row('Набавка на лиценцирани софтвери за потребите на Општина Аеродром', 'Licensed software for the municipality', 'трговија и услуги СМАРТ СОЛУТИОНС увоз-извоз Скопје', '5421586', '797.839', '2025-12-01'),
    row('Набавка на интернет услуги за потребите на Општина Аеродром и hosting на web страницата на Општина Аеродром', 'Internet services and hosting of the municipality’s web page', 'телекомуникации и услуги НЕОТЕЛ АД увоз-извоз Скопје', '5888816', '382.320', '2025-12-11'),
    row('Интернет пристап до Закони, подзаконски акти и судска пракса за потребите на Општина Аеродром', 'Internet access to laws, regulations and case law', 'консултантски услуги АЦТ!- Скопје', '6355501', '46.020', '2026-03-12'),
    row('Набавка на антивирусни програми за потребите на Општина Аеродром', 'Antivirus programs for the municipality', 'професионални и консултантски услуги ЕНЛЕЈЕР Скопје', '7385986', '310.800', '2026-12-04'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страница може да е дел и од договор со друг предмет.', en: 'The words in each contract’s subject were searched. A website can also be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public companies and institutions are not included.' },
  ],
}
