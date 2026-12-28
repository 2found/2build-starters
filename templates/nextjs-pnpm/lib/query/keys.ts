// Every query key comes from qk so invalidation can target a whole feature.
export const qk = {
  health: () => ['health'] as const,
  sampleMembers: (state: string | null) => ['sample', 'members', state] as const,
  sampleMember: (id: string) => ['sample', 'member', id] as const,
}
