import type { Contracts, T } from '../../town/types'

/**
 * The digital contracts among the municipality's published contracts (contracts.json, read from e-nabavki.gov.mk on 24 Dec 2026).
 * "None for a website" rests on the words in the subjects: no subject among the 631 mentions web, сајт, хостинг or интернет страница.
 * Companies appear under the names in the public record.
 */
const body: T = { mk: 'Општина Карпош', en: 'Municipality of Karpoš' }
const row = (mk: string, en: string, supplier: string, reg: string, mkd: string, date: string) => ({ body, subject: { mk, en }, supplier, reg, mkd, date })

export const CONTRACTS: Contracts = {
  portal: { name: 'e-nabavki.gov.mk', url: 'https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0', checked: '2026-12-24', period: { mk: 'март 2023 до декември 2026', en: 'March 2023 to December 2026' } },
  own: {
    total: 631,
    byYear: { '2023': 149, '2024': 174, '2025': 191, '2026': 117 },
    websiteContracts: 0,
    digital: [
      row('Софтверско решение за е-услуги, поврзано со постојните системи за документи и сметководство', 'Software for e-services, linked to the existing document and accounting systems', 'ТЕКСАНО', '7507712', '890,074', '2025-10-17'),
      row('Апликација за дигитализација на процесите во работата на општината', 'An application to digitise the municipality’s work processes', 'ТЕКСАНО', '7507712', '598,500', '2024-03-06'),
      row('Одржување на апликативните решенија и нови модули', 'Maintenance of the applications, and new modules', 'ТЕКСАНО', '7507712', '898,261', '2025-06-02'),
      row('Модул за евиденција на работно време', 'A working-time module', 'ТЕКСАНО', '7507712', '499,990', '2025-08-04'),
      row('Надградба и одржување на географскиот информациски систем (ГИС)', 'Upgrade and maintenance of the geographic information system (GIS)', 'ГДи', '5239923', '700,000', '2023-10-19'),
      row('Надградба и одржување на ГИС', 'Upgrade and maintenance of the GIS', 'ГДи', '5239923', '1,200,000', '2024-11-25'),
      row('Надградба и одржување на ГИС', 'Upgrade and maintenance of the GIS', 'ГДи', '5239923', '1,199,942', '2025-11-05'),
      row('Резервни копии на податоци во облак', 'Cloud back-up of data', 'НЕОКОМ АД', '4139895', '801,059', '2024-06-27'),
      row('Резервни копии на податоци во облак', 'Cloud back-up of data', 'НЕОКОМ АД', '4139895', '898,169', '2025-10-06'),
      row('Лиценци за сервери, оперативни системи и антивирус', 'Licences for servers, operating systems and antivirus', 'ЗОТЕБРОС', '5952948', '489,300', '2024-07-25'),
      row('Лиценци за сервери, оперативни системи и антивирус', 'Licences for servers, operating systems and antivirus', 'ЛЕВЕЛ ПОИНТ', '7374607', '600,000', '2026-02-06'),
      row('Одржување на електронската архива', 'Maintenance of the electronic archive', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '249,924', '2023-09-04'),
      row('Одржување на електронската архива', 'Maintenance of the electronic archive', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '299,484', '2024-09-24'),
      row('Одржување на електронската архива', 'Maintenance of the electronic archive', 'МАКЕДОНСКИ БИЗНИС СИСТЕМИ', '4271556', '299,909', '2025-10-06'),
      row('Одржување на апликативните решенија и евиденцијата на работно време', 'Maintenance of the applications and the working-time records', 'ТЕКСАНО', '7507712', '598,968', '2026-12-03'),
      row('Одржување на ГИС', 'Maintenance of the GIS', 'ГДи', '5239923', '1,199,942', '2026-11-30'),
      row('Резервни копии на податоци во облак', 'Cloud back-up of data', 'НЕОКОМ АД', '4139895', '1,339,663', '2026-12-02'),
      row('Софтвер за транскрипција', 'Transcription software', 'ИНОВАТИВА', '7680929', '257,146', '2025-10-01'),
    ],
  },
  others: [],
  limits: [
    { mk: 'Пребарани се зборовите во предметот на договорот. Веб-страницата може да е дел од договор со друг предмет.', en: 'The words in each contract’s subject were searched. A website may be part of a contract with a different subject.' },
    { mk: 'Порталот содржи договори од 2023 наваму. Вредноста на договорот не е исто што и исплатено, а ДДВ не е проверен.', en: 'The portal holds contracts from 2023 on. A contract’s value is not what was paid, and whether it includes VAT was not checked.' },
    { mk: 'Само договори на самата општина; јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts; public enterprises and institutions are not included.' },
  ],
}
