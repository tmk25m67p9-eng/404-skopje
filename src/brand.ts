import type { T } from './i18n'

/**
 * The project's identity, in one place. The name is "404" (the page-not-found error). A fork renames it here and every page and the footer follow.
 */
export const BRAND = {
  name: { mk: '404', en: '404' } as T,
  tagline: {
    mk: 'Независна и неофицијална проверка на тоа колку сајтовите на општината му служат на обичниот граѓанин. Направена така што секој град може да ја копира.',
    en: 'An independent, unofficial check of how the municipality’s websites treat an ordinary citizen. Made to be copied by any other town.',
  } as T,
}

/** The four labels every finding carries. Order is severity of claim, mildest last. */
export const KINDS = {
  mistake: {
    label: { mk: 'Грешка', en: 'Mistake' } as T,
    means: { mk: 'Нешто што не работи или е погрешно, а секој може да го провери: линк што не води никаде, пробен текст од шаблон, погрешен јазик.', en: 'Something broken or wrong that anyone can verify: a link that goes nowhere, placeholder text, the wrong language.' } as T,
  },
  gap: {
    label: { mk: 'Пропуст', en: 'Gap' } as T,
    means: { mk: 'Информација или услуга што треба да постои, а ја нема или е прекината: празна страница, податоци што престанале да се објавуваат.', en: 'Information or a service that should exist but doesn’t, or has stopped: an empty page, data that ends.' } as T,
  },
  record: {
    label: { mk: 'Информативно', en: 'For information' } as T,
    means: { mk: 'Факт што самата општина го објавила (на пример, небезбедна вода). Не е критика, туку нешто што треба да се знае.', en: 'A fact the municipality itself published (for example, unsafe water). Not criticism, just something that should be seen.' } as T,
  },
}
