import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 20 Dec 2026).
 * The subjects were searched for the Macedonian words for web, site, internet, hosting, software, portal, application, GIS, IT equipment and antivirus
 * (the same search as for the other places). Companies appear under the names in the public record. NOT reviewed.
 * Amendments to contracts were NOT searched: the project has no tool for the portal's list of changes (docs/unattended/QUESTIONS-kiselavoda.md).
 */
const body: T = { mk: 'Општина Кисела Вода', en: 'Municipality of Kisela Voda' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-20', period: { mk: 'од 2023 до декември 2026', en: '2023 to December 2026' } },
  own: {
    total: 189,
    byYear: { '2026': 37, '2025': 62, '2024': 52, '2023': 38 },
    websiteContracts: 0,
    digital: [
      row("Одржување на софтвер за финансиско и работење", "Maintenance of finance and operations software", "информатички инженеринг ЕДУСОФТ Скопје", '5122473', '113,280', '2026-08-27'),
      row("Одржување на хардвер и  компјутерска опрема", "Maintenance of hardware and computer equipment", "компјутерски инженеринг,сервис и трговија,експорт-импорт ДИГИКОМ Скопје", '4937813', '300,000', '2026-08-27'),
      row("Набавка на услуги од фиксна телефонија и интернет", "Fixed telephone and internet services", "телекомуникации и услуги НЕОТЕЛ АД увоз-извоз Скопје", '5888816', '700,000', '2026-02-20'),
      row("Набавка на лиценци за софтвер", "Software licences", "компјутерски инженеринг,сервис и трговија,експорт-импорт ДИГИКОМ Скопје", '4937813', '891,508', '2025-11-28'),
      row("Набавка на хардвер ( персонални компјутери, Сториџ,мрежна опрема и друго)", "Hardware (personal computers, storage, network equipment and more)", "компјутерски инженеринг,сервис и трговија,експорт-импорт ДИГИКОМ Скопје", '4937813', '495,467', '2025-11-26'),
      row("Одржување на софтвер за финансиско и работење", "Maintenance of finance and operations software", "информатички инженеринг ЕДУСОФТ Скопје", '5122473', '99,998', '2025-07-28'),
      row("Превентивно и адаптивно одржување со вклучени нови модули на Гис порталот", "Preventive and adaptive maintenance of the GIS portal, with new modules", "трговија и компјутерски услуги ИНТЕЛЕГЕНТ НЕТВОРК СОЛУШН Скопје", '6264921', '999,460', '2025-07-28'),
      row("Набавка на услуги од фиксна телефонија и интернет", "Fixed telephone and internet services", "телекомуникации и услуги НЕОТЕЛ АД увоз-извоз Скопје", '5888816', '599,999', '2024-12-19'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страница може да е дел и од договор со друг предмет.', en: 'The words in each contract’s subject were searched. A website can also be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени. Измени на договори не се пребарани.', en: 'Only the municipality’s own contracts; public companies and institutions are not included. Amendments to contracts were not searched.' },
  ],
}
