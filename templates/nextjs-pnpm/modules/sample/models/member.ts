export type FactKey = 'role' | 'team' | 'based' | 'started' | 'phone'

export type Member = {
  id: string
  name: string
  /** The answer a reader opens the record for. */
  standing: string
  summary: string
  facts: Partial<Record<FactKey, string>>
  related: { id: string; name: string; relation: string }[]
}

export const factLabels: Record<FactKey, string> = {
  role: 'Role',
  team: 'Team',
  based: 'Based in',
  started: 'Started',
  phone: 'Phone',
}

/** Recorded facts become rows; the rest is offered once, after them. */
export function splitFacts(facts: Member['facts']) {
  const keys = Object.keys(factLabels) as FactKey[]
  return { known: keys.filter((key) => facts[key]), missing: keys.filter((key) => !facts[key]) }
}
