// The same as jsx-runtime.ts, for `npm run dev`.
import * as R from 'react/jsx-dev-runtime'
import { marked } from './mark'

export const Fragment = R.Fragment
export const jsxDEV = (...[type, props, ...rest]: Parameters<typeof R.jsxDEV>) => R.jsxDEV(type, marked(type, props), ...rest)
