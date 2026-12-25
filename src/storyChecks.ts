/** Each finding's check and result, read from a place's cards.json, for grouping the findings into stories (src/stories.ts). */
export const checksOf = (cards: { findings: Record<string, { check: string; outcome: string }> }): Record<number, { check: string; outcome: string }> =>
  Object.fromEntries(Object.entries(cards.findings).map(([n, c]) => [Number(n), { check: c.check, outcome: c.outcome }]))
