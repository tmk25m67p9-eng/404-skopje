import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 18 Dec 2026).
 * "Three for a website" rests on the words in the subjects: three of the 244 mention a web page, hosting or an internet page.
 * Companies appear under the names in the public record. Written by an unattended run on 18 Dec 2026; not approved.
 */
const body: T = { mk: 'Општина Ѓорче Петров', en: 'Municipality of Gjorče Petrov' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-18', period: { mk: 'од 2023 до декември 2026', en: '2023 to December 2026' } },
  own: {
    total: 244,
    byYear: { '2023': 36, '2024': 69, '2025': 86, '2026': 53 },
    websiteContracts: 3,
    digital: [
      row('Интернет поврзување, хостирање на деловна пошта и на интернет страница', 'Internet connection, hosting of business email and of the website', 'ИНТЕРСПАЦЕ', '6986625', '320,511', '2023-12-04'),
      row('Услуги за интернет поврзување и хостирање на интернет страница', 'Internet connection and hosting of the website', 'ИНТЕРСПАЦЕ', '6986625', '485,651', '2024-11-11'),
      row('Услуги за интернет поврзување, хостирање на деловна пошта и веб страна', 'Internet connection, hosting of business email and of the web page', 'ИНТЕРСПАЦЕ', '6986625', '472,000', '2025-12-04'),
      row('Набавка на софтвер за потребите на општината', 'Software for the municipality’s needs', 'ИНТЕЛЕГЕН', '6264921', '3,799,600', '2024-12-02'),
      row('Софтвер за влез-излез и контрола на работното време', 'Software for entry and exit and working-time control', 'СМАРТ ЛИВИНГ', '6720080', '119,741', '2026-02-19'),
      row('Софтвер за контрола на системот за климатизација', 'Software for controlling the air-conditioning system', 'ТЕХНОК', '5387612', '394,120', '2026-07-22'),
      row('Одржување на хардверска опрема и резервни делови', 'Maintenance of hardware and spare parts', 'ДАТАКОМ ЈВ', '7362803', '413,000', '2023-11-06'),
      row('Одржување на хардверска опрема и резервни делови', 'Maintenance of hardware and spare parts', 'ДАТАКОМ ЈВ', '7362803', '472,000', '2024-12-11'),
      row('Одржување и надградба на информатичка опрема', 'Maintenance and upgrade of IT equipment', 'ДАТАКОМ ЈВ', '7362803', '429,379', '2025-12-31'),
      row('Информатичка опрема', 'IT equipment', 'АРЦ ЛТД', '7355653', '731,672', '2026-03-30'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страницата може да е дел од договор со друг предмет.', en: 'The words in each contract’s subject were searched. A website may be part of a contract with another subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени. Добавувачите што можеби се лица не се именувани.', en: 'Only the municipality’s own contracts; public enterprises and institutions are not included. Suppliers that may be persons are not named.' },
  ],
}
