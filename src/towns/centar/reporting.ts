import type { Reporting } from '../../town/types'
import boundary from './boundary.json'

/**
 * The "report a problem" tool for Centar (src/apps/popravi.tsx): where the map opens, who handles which kind of problem, and sample
 * reports. Added in the second stage, 1 Dec 2026, NOT yet reviewed. The outline in boundary.json is Centar's shape from geoBoundaries
 * (Macedonia, ADM2, simplified; CC BY 4.0), the file downloaded on 29 Nov 2026 with permission.
 * Who handles what: the municipality's work is what its 2026 budget pays for (street upkeep and traffic, street lighting, public
 * cleaning, parks, street furniture); parking is the municipality's own company (poc.mk); the City's companies and what they do come
 * from skopje.gov.mk, "Јавни претпријатија", as read for Karpoš. Which street belongs to the City and which to the municipality was not
 * checked, and the City's rubbish and stray-dog companies were not looked up in Centar's own news.
 * The samples are made up and are marked as examples on screen. No reporter names: no private person appears.
 */
export const REPORTING: Reporting = {
  center: [41.996, 21.428],
  boundary: boundary as unknown as Reporting['boundary'],
  bodies: {
    opstina: { name: { mk: 'Општина Центар', en: 'Municipality of Centar' }, href: 'https://www.centar.gov.mk', handles: { mk: 'Локални улици и тротоари, улично осветлување, јавна чистота, паркови и урбана опрема (според буџетот за 2026).', en: 'Local streets and pavements, street lighting, public cleaning, parks and street furniture (as its 2026 budget shows).' } },
    parking: { name: { mk: 'ЈП Паркинзи на Општина Центар', en: 'Parking company of Centar (POC)' }, href: 'https://poc.mk', handles: { mk: 'Јавни паркиралишта и непрописно паркирани возила.', en: 'Public car parks and wrongly parked vehicles.' } },
    higiena: { name: { mk: 'ЈП Комунална хигиена (Град Скопје)', en: 'Komunalna Higiena (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Собирање смет и чистота во градот.', en: 'Rubbish collection and city cleaning.' } },
    vodovod: { name: { mk: 'ЈП Водовод и канализација (Град Скопје)', en: 'Water and Sewerage company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Вода за пиење, отпадни и атмосферски води.', en: 'Drinking water, waste water and rainwater.' } },
    ulici: { name: { mk: 'ЈП Улици и патишта (Град Скопје)', en: 'Streets and Roads company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Магистрални и собирни улици и плоштади.', en: 'Main and collector streets, and squares.' } },
    lajka: { name: { mk: 'ЈП Лајка (Град Скопје)', en: 'Lajka (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Бездомни кучиња.', en: 'Stray dogs.' } },
  },
  urgent: { mk: 'Ако некој е во опасност, веднаш јавете се: итна помош 194, противпожарна 193, полиција 192.', en: 'If someone is in danger, call at once: ambulance 194, fire brigade 193, police 192.' },
  categories: [
    { id: 'pothole', body: 'opstina', label: { mk: 'Дупка на локална улица', en: 'A pothole on a local street' } },
    { id: 'mainroad', body: 'ulici', label: { mk: 'Оштетена главна улица', en: 'A damaged main street' } },
    { id: 'lighting', body: 'opstina', label: { mk: 'Улично осветлување', en: 'Street lighting' } },
    { id: 'pavement', body: 'opstina', label: { mk: 'Тротоари и пристапност', en: 'Pavements and accessibility' } },
    { id: 'parking', body: 'parking', label: { mk: 'Паркирање и непрописно паркирани возила', en: 'Parking and wrongly parked vehicles' } },
    { id: 'waste', body: 'higiena', label: { mk: 'Ѓубре и полни контејнери', en: 'Rubbish and full bins' } },
    { id: 'water', body: 'vodovod', label: { mk: 'Вода и канализација', en: 'Water and sewerage' } },
    { id: 'parks', body: 'opstina', label: { mk: 'Паркови, игралишта и зеленило', en: 'Parks, playgrounds and greenery' } },
    { id: 'dogs', body: 'lajka', label: { mk: 'Кучиња скитници', en: 'Stray dogs' } },
    { id: 'other', body: 'opstina', label: { mk: 'Друго', en: 'Something else' } },
  ],
  samples: [
    { lat: 41.9962, lng: 21.4262, categoryId: 'lighting', status: 'fixed', age: 20, title: 'Не свети светилка кај игралиштето', description: 'Измислен пример: една светилка не работи веќе неколку вечери.',
      replies: [{ age: 16, kind: 'progress', fromInstitution: true, text: 'Екипа е упатена на терен.' }, { age: 12, kind: 'fixed', fromInstitution: true, text: 'Светилката е заменета.' }] },
    { lat: 41.9925, lng: 21.4215, categoryId: 'pothole', status: 'progress', age: 9, title: 'Дупка во локална улица', description: 'Измислен пример: дупка што по дожд се полни со вода.',
      replies: [{ age: 6, kind: 'progress', fromInstitution: true, text: 'Поправката е закажана.' }] },
    { lat: 41.9995, lng: 21.4225, categoryId: 'parking', status: 'sent', age: 5, title: 'Возило на тротоар', description: 'Измислен пример: паркирано возило го затвора поминот за пешаци.' },
    { lat: 41.9890, lng: 21.4295, categoryId: 'pavement', status: 'sent', age: 24, title: 'Скршени плочки на тротоар', description: 'Измислен пример: со количка тешко се поминува.',
      replies: [{ age: 10, kind: 'citizen-not-fixed', text: 'Сè уште не е поправено.' }] },
    { lat: 41.9945, lng: 21.4335, categoryId: 'parks', status: 'fixed', age: 33, title: 'Скршена клупа во парк', description: 'Измислен пример: клупата има извадени штици.',
      replies: [{ age: 28, kind: 'fixed', fromInstitution: true, text: 'Клупата е поправена.' }] },
  ],
}
