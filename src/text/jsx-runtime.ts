import * as R from 'react/jsx-runtime'
import { marked } from './mark'

export const Fragment = R.Fragment
export const jsx: typeof R.jsx = (type, props, key) => R.jsx(type, marked(type, props), key)
export const jsxs: typeof R.jsxs = (type, props, key) => R.jsxs(type, marked(type, props), key)
