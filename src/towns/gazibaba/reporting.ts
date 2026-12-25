import type { Reporting } from '../../town/types'
import boundary from './boundary.json'

/**
 * The "report a problem" tool for Gazi Baba (src/apps/popravi.tsx): where the map opens, who handles which kind of problem, and sample reports.
 * Drafted by an unattended run on 18 Dec 2026; NOT reviewed. There is NO outline of the municipality: the runbook allows downloads only from public sites of
 * the City, the municipalities and national bodies, and the usual outline source (geoBoundaries) is not one of them; without it any spot
 * can be marked. The map centre is approximate (the Čento area). Who handles what: the municipality's page „ЈП и институции на ОГБ“ lists the City's public
 * companies; what each does is taken from its name only. Which street belongs to the City and which to the municipality was not checked.
 * The samples are made up and are marked as examples on screen. No reporter names: no private person appears.
 */
export const REPORTING: Reporting = {
  center: [42.005, 21.475],
  boundary: boundary as unknown as Reporting['boundary'],
  bodies: {
    opstina: { name: { mk: 'Општина Гази Баба', en: 'Municipality of Gazi Baba' }, href: 'https://gazibaba.gov.mk', handles: { mk: 'Локални улици и тротоари, улично осветлување, јавна чистота и зеленило на локално ниво; прашањата за кои не е јасно кој е надлежен.', en: 'Local streets and pavements, street lighting, local cleaning and greenery; questions where it is not clear who is responsible.' } },
    jkp: { name: { mk: 'ЈКП Гази Баба 2007', en: 'JKP Gazi Baba 2007' }, href: 'https://jkpgb2007.gov.mk/', handles: { mk: 'Рекламации за инфраструктурни услуги (според страницата на општината).', en: 'Complaints about infrastructure services (according to the municipality’s page).' } },
    higiena: { name: { mk: 'Комунална хигиена Скопје', en: 'Komunalna Higiena Skopje' }, href: 'https://e.khigiena.com.mk/', handles: { mk: 'Собирање смет и чистота (според името на претпријатието).', en: 'Rubbish collection and cleanliness (by the company’s name).' } },
    vodovod: { name: { mk: 'ЈП Водовод и канализација', en: 'Water and Sewerage company' }, href: 'https://www.vodovod-skopje.com.mk/', handles: { mk: 'Вода и канализација.', en: 'Water and sewerage.' } },
    ulici: { name: { mk: 'ЈП Улици и патишта – Скопје', en: 'Streets and Roads company' }, href: 'https://uip.gov.mk/', handles: { mk: 'Улици и патишта (по името на претпријатието).', en: 'Streets and roads (by the company’s name).' } },
    parkovi: { name: { mk: 'Паркови и зеленило', en: 'Parks and Greenery company' }, href: 'https://parkovi.com.mk/', handles: { mk: 'Паркови и зеленило (по името на претпријатието).', en: 'Parks and greenery (by the company’s name).' } },
  },
  urgent: { mk: 'Ако некој е во опасност, веднаш јавете се: итна помош 194, противпожарна 193, полиција 192.', en: 'If someone is in danger, call at once: ambulance 194, fire brigade 193, police 192.' },
  categories: [
    { id: 'pothole', body: 'opstina', label: { mk: 'Дупка на локална улица', en: 'A pothole on a local street' } },
    { id: 'mainroad', body: 'ulici', label: { mk: 'Оштетена главна улица', en: 'A damaged main street' } },
    { id: 'lighting', body: 'opstina', label: { mk: 'Улично осветлување', en: 'Street lighting' } },
    { id: 'pavement', body: 'opstina', label: { mk: 'Тротоари и пристапност', en: 'Pavements and accessibility' } },
    { id: 'waste', body: 'higiena', label: { mk: 'Ѓубре и полни контејнери', en: 'Rubbish and full bins' } },
    { id: 'water', body: 'vodovod', label: { mk: 'Вода и канализација', en: 'Water and sewerage' } },
    { id: 'parks', body: 'parkovi', label: { mk: 'Паркови и зеленило', en: 'Parks and greenery' } },
    { id: 'infra', body: 'jkp', label: { mk: 'Рекламација за инфраструктурна услуга', en: 'A complaint about an infrastructure service' } },
    { id: 'other', body: 'opstina', label: { mk: 'Друго', en: 'Something else' } },
  ],
  samples: [
    { lat: 42.0062, lng: 21.4781, categoryId: 'lighting', status: 'fixed', age: 20, title: 'Не свети светилка кај игралиштето', description: 'Измислен пример: една светилка не работи веќе неколку вечери.',
      replies: [{ age: 16, kind: 'progress', fromInstitution: true, text: 'Екипа е упатена на терен.' }, { age: 12, kind: 'fixed', fromInstitution: true, text: 'Светилката е заменета.' }] },
    { lat: 42.0031, lng: 21.4702, categoryId: 'pothole', status: 'progress', age: 9, title: 'Дупка во локална улица', description: 'Измислен пример: дупка што по дожд се полни со вода.',
      replies: [{ age: 6, kind: 'progress', fromInstitution: true, text: 'Поправката е закажана.' }] },
    { lat: 42.0079, lng: 21.4733, categoryId: 'waste', status: 'sent', age: 5, title: 'Полни контејнери', description: 'Измислен пример: контејнерите не се испразнети и ѓубрето е околу нив.' },
  ],
}
