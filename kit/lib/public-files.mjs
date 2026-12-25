/**
 * Which files of this project may be in a copy: the one that is published (scripts/public-copy.mjs) and one for another town (kit/create.mjs).
 * Allowed, not forbidden: a new file stays out until it is added here.
 */
const ALLOWED = [
  /^(\.gitignore|LICENSE|LICENSE-CONTENT\.md|README\.md|biome\.jsonc|index\.html|package(-lock)?\.json|requirements\.txt|site\.json|tsconfig\.json|vite\.config\.ts)$/,
  /^(apps|src|tests)\//, /^scripts\/(?!public-copy\.mjs$)/,
  /^public\/(favicon\.svg|fallback(-now)?\.css|og-skopje\.png|laws\/|towns\/)/,
  /^kit\/(?!audits\/)/,
  /^data\/(checklist|law-reading|matrix|matrix-seeds|matrix-index2026|method|ux)\.json$/,
  /^docs\/(ANONYMITY|BENCHMARK|CHARTER|NEW-TOWN|OPEN-SOURCE|STYLE-GUIDE|WRITING-GUIDE\.mk)\.md$/,
]
/** What the tools leave behind, git-ignored here but present in a folder without git. The originals and transcripts can name private people. */
const LEFT_BEHIND = /^kit\/(cache|models)\/|(^|\/)(__pycache__|evidence-originals|\.env[^/]*|\.DS_Store)(\/|$)|^public\/towns\/[^/]+\/(transcripts\/(?!index\.json|[^/]*\.checked\.json)|documents\/glasnik-)/

export const isPublic = (file) => ALLOWED.some((rule) => rule.test(file)) && !LEFT_BEHIND.test(file)
