import type { Reporting } from '../../town/types'
import boundary from './boundary.json'

/**
 * The "report a problem" tool for Gjorče Petrov (src/apps/popravi.tsx): where the map opens, who handles which kind of problem, and sample reports.
 * Drafted by an unattended run on 18 Dec 2026; NOT reviewed. There is NO outline of the municipality: the runbook allows downloads only from public sites of
 * the City, the municipalities and national bodies, and the usual outline source (geoBoundaries) is not one of them (QUESTIONS-gjorcepetrov.md, question 7); without it any
 * spot can be marked. The map centre is approximate (the municipal building at Ѓорче Петров 22). Who handles what: the municipality's work is what its budget pays for
 * (street upkeep, street lighting, public cleaning, parks, street furniture); the City's companies are those the City's page lists, and what each does is taken from its name only.
 * Which street belongs to the City and which to the municipality was not checked. The samples are made up and are marked as examples on screen. No reporter names: no private person appears.
 */
export const REPORTING: Reporting = {
  center: [42.0, 21.37],
  boundary: boundary as unknown as Reporting['boundary'],
  bodies: {
    opstina: { name: { mk: 'Општина Ѓорче Петров', en: 'Municipality of Gjorče Petrov' }, href: 'https://opstinagpetrov.gov.mk', handles: { mk: 'Локални улици и тротоари, улично осветлување, јавна чистота, паркови и урбана опрема (според буџетот на општината). Пријава: општиот формулар на страницата „Контакт“.', en: 'Local streets and pavements, street lighting, public cleaning, parks and street furniture (according to the municipality’s budget). To report: the general form on the “Contact” page.' } },
    higiena: { name: { mk: 'ЈП Комунална хигиена (Град Скопје)', en: 'Komunalna Higiena (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Собирање смет и чистота (според името на претпријатието).', en: 'Rubbish collection and cleanliness (by the company’s name).' } },
    vodovod: { name: { mk: 'ЈП Водовод и канализација (Град Скопје)', en: 'Water and Sewerage company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Вода за пиење и канализација (според името на претпријатието).', en: 'Drinking water and sewerage (by the company’s name).' } },
    ulici: { name: { mk: 'ЈП Улици и патишта (Град Скопје)', en: 'Streets and Roads company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Улици и патишта (според името на претпријатието).', en: 'Streets and roads (by the company’s name).' } },
  },
  urgent: { mk: 'Ако некој е во опасност, веднаш јавете се: итна помош 194, противпожарна 193, полиција 192.', en: 'If someone is in danger, call at once: ambulance 194, fire brigade 193, police 192.' },
  categories: [
    { id: 'pothole', body: 'opstina', label: { mk: 'Дупка на локална улица', en: 'A pothole on a local street' } },
    { id: 'mainroad', body: 'ulici', label: { mk: 'Оштетена главна улица', en: 'A damaged main street' } },
    { id: 'lighting', body: 'opstina', label: { mk: 'Улично осветлување', en: 'Street lighting' } },
    { id: 'pavement', body: 'opstina', label: { mk: 'Тротоари и пристапност', en: 'Pavements and accessibility' } },
    { id: 'waste', body: 'higiena', label: { mk: 'Ѓубре и полни контејнери', en: 'Rubbish and full bins' } },
    { id: 'water', body: 'vodovod', label: { mk: 'Вода и канализација', en: 'Water and sewerage' } },
    { id: 'other', body: 'opstina', label: { mk: 'Друго', en: 'Something else' } },
  ],
  samples: [
    { lat: 42.0012, lng: 21.3702, categoryId: 'lighting', status: 'fixed', age: 20, title: 'Не свети светилка кај игралиштето', description: 'Измислен пример: една светилка не работи веќе неколку вечери.',
      replies: [{ age: 16, kind: 'progress', fromInstitution: true, text: 'Екипа е упатена на терен.' }, { age: 12, kind: 'fixed', fromInstitution: true, text: 'Светилката е заменета.' }] },
    { lat: 41.9981, lng: 21.3655, categoryId: 'pothole', status: 'progress', age: 9, title: 'Дупка во локална улица', description: 'Измислен пример: дупка што по дожд се полни со вода.',
      replies: [{ age: 6, kind: 'progress', fromInstitution: true, text: 'Поправката е закажана.' }] },
    { lat: 42.0035, lng: 21.3741, categoryId: 'waste', status: 'sent', age: 5, title: 'Полни контејнери', description: 'Измислен пример: контејнерите не се испразнети и ѓубрето е околу нив.' },
  ],
}
