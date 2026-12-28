import { MULTI, PLACES } from '../town'

/**
 * The tools were pages of their own until 28 December 2026: apps/budzet/?m=karpos#iznos. Those addresses still work, and lead to the
 * same screen inside the municipality: #/karpos/kako-moze/budzet/iznos. The language and the display on a tablet travel along.
 */
const search = new URLSearchParams(window.location.search), named = search.get('m')
search.delete('m')
const place = MULTI && PLACES.some((p) => p.slug === named) ? `/${named}` : ''
const [screen, report] = window.location.hash.slice(1).split('/')
// without a place, a site with several of them opens its list of places
const to = `#${place}/kako-moze/${document.body.dataset.app}${screen ? `/${screen}` : ''}${report ? `?id=${report}` : ''}`
window.location.replace(`../../${`${search}` && `?${search}`}${to}`)
