/**
 * The Method preview, for review only: switched on by VITE_METHOD=1 (launch name "404-skopje-method").
 * Without it nothing below is built into the site and the pages are as they were.
 */
import { lazy, Suspense } from 'react'

export const METHOD_PREVIEW = import.meta.env.VITE_METHOD === '1'
const Page = METHOD_PREVIEW ? lazy(() => import('./Method')) : null
const Card = METHOD_PREVIEW ? lazy(() => import('./CardFold')) : null

export function MethodRoute() {
  return <Suspense fallback={null}>{Page && <Page />}</Suspense>
}
export function CardPreview({ n }: { n: number }) {
  return Card ? <Suspense fallback={null}><Card n={n} /></Suspense> : null
}
