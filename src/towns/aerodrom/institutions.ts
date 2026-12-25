/**
 * Findings whose institutions are set by hand, not read from their wording (src/agencies.ts). Written 18 Dec 2026 (piece 5a): each entry
 * lists only the bodies the finding's own text names. The kindergartens and the school named in finding 15 are NOT counted in that finding
 * (it is about the municipality's own units), so only the municipality is listed.
 */
export const INSTITUTIONS: Record<number, string[]> = {
  1: ['council'], 2: ['council'], 3: ['council'], 8: ['council'], 9: ['council'], 15: ['council'],
  33: ['council'], 34: ['council'], 35: ['council'], 36: ['council'], 37: ['council'], 38: ['council'], 39: ['council'],
  40: ['council'],
}
