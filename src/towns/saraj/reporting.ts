import type { Reporting } from '../../town/types'
import boundary from './boundary.json'

/**
 * The "report a problem" tool for Saraj (src/apps/popravi.tsx): where the map opens, who handles which kind of problem, and sample reports.
 * Written 18 Dec 2026 by an unattended run, NOT reviewed. The outline in boundary.json is from geoBoundaries (Macedonia, ADM2, simplified; CC BY 4.0), taken on 20 Dec 2026 from the copy downloaded on 29 Nov. The centre is the approximate middle of the built-up part of the municipality.
 * Who handles what: copied from Aerodrom's file (the City of Skopje's companies as read for Karpoš, skopje.gov.mk, "Јавни претпријатија"); what the
 * municipality of Saraj itself handles was NOT read from its pages (its “Raporto probleme” page was opened in piece 10b), so the municipality's line is the usual
 * local-street work and must be checked. Which street belongs to the City and which to the municipality was not checked.
 * The samples are made up and are marked as examples on screen. No reporter names: no private person appears.
 */
export const REPORTING: Reporting = {
  center: [42.003, 21.29],
  boundary: boundary as unknown as Reporting['boundary'],
  bodies: {
    opstina: { name: { mk: 'Општина Сарај', en: 'Municipality of Saraj' }, href: 'https://saraj.gov.mk', handles: { mk: 'Локални улици и тротоари, улично осветлување, јавна чистота, паркови, урбана опрема.', en: 'Local streets and pavements, street lighting, public cleaning, parks, street furniture.' } },
    higiena: { name: { mk: 'ЈП Комунална хигиена (Град Скопје)', en: 'Komunalna Higiena (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Собирање смет и чистота на градските површини.', en: 'Rubbish collection and cleaning of City areas.' } },
    vodovod: { name: { mk: 'ЈП Водовод и канализација (Град Скопје)', en: 'Water and Sewerage company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Вода за пиење, одвод и канализација.', en: 'Drinking water, drainage and sewerage.' } },
    ulici: { name: { mk: 'ЈП Улици и патишта (Град Скопје)', en: 'Streets and Roads company (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Магистрални и собирни улици.', en: 'Main and collector streets.' } },
    lajka: { name: { mk: 'ЈП Лајка (Град Скопје)', en: 'Lajka (City of Skopje)' }, href: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/', handles: { mk: 'Бездомни кучиња.', en: 'Stray dogs.' } },
  },
  urgent: { mk: 'Ако некој е во опасност, веднаш јавете се: итна помош 194, противпожарна 193, полиција 192.', en: 'If someone is in danger, call at once: ambulance 194, fire brigade 193, police 192.' },
  categories: [
    { id: 'pothole', body: 'opstina', label: { mk: 'Дупка на локална улица', en: 'A pothole on a local street' } },
    { id: 'mainroad', body: 'ulici', label: { mk: 'Оштетена главна улица', en: 'A damaged main street' } },
    { id: 'lighting', body: 'opstina', label: { mk: 'Улично осветлување', en: 'Street lighting' } },
    { id: 'pavement', body: 'opstina', label: { mk: 'Тротоари и пристапност', en: 'Pavements and accessibility' } },
    { id: 'waste', body: 'higiena', label: { mk: 'Ѓубре и полни контејнери', en: 'Rubbish and full bins' } },
    { id: 'water', body: 'vodovod', label: { mk: 'Вода и канализација', en: 'Water and sewerage' } },
    { id: 'parks', body: 'opstina', label: { mk: 'Паркови, игралишта и зеленило', en: 'Parks, playgrounds and greenery' } },
    { id: 'dogs', body: 'lajka', label: { mk: 'Кучиња скитници', en: 'Stray dogs' } },
    { id: 'other', body: 'opstina', label: { mk: 'Друго', en: 'Something else' } },
  ],
  samples: [
    { lat: 42.004, lng: 21.285, categoryId: 'lighting', status: 'fixed', age: 20, title: 'Не свети светилка кај игралиштето', description: 'Измислен пример: една светилка не работи веќе неколку недели.',
      replies: [{ age: 16, kind: 'progress', fromInstitution: true, text: 'Екипа е упатена на терен.' }, { age: 12, kind: 'fixed', fromInstitution: true, text: 'Светилката е заменета.' }] },
    { lat: 42.001, lng: 21.295, categoryId: 'pothole', status: 'sent', age: 6, title: 'Дупка на улицата пред училиштето', description: 'Измислен пример: дупка на коловозот пред влезот на училиштето.' },
  ],
}
