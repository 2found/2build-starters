import { ApiError } from '@/lib/api'
import type { Member } from '../../models/member'

// Fictional people held in memory so the sample runs without a backend. A real
// feature calls apiFetch here and nothing else in the screen changes.
const members: Member[] = [
  {
    id: 'linh',
    name: 'Linh Tran',
    standing: 'Leads your project',
    summary: 'Design systems. Usually replies within an hour.',
    facts: { role: 'Design lead', team: 'Platform', based: 'Da Nang', started: 'March 2021' },
    related: [{ id: 'minh', name: 'Minh Do', relation: 'Reports to Linh' }],
  },
  {
    id: 'minh',
    name: 'Minh Do',
    standing: 'On your team',
    summary: 'Front end. Away until Thursday.',
    facts: { role: 'Engineer', team: 'Platform' },
    related: [{ id: 'linh', name: 'Linh Tran', relation: 'Manager' }],
  },
]

const wait = () => new Promise((resolve) => setTimeout(resolve, 400))

export async function fetchMembers(state: string | null): Promise<Member[]> {
  await wait()
  if (state === 'error') throw new ApiError(400, 'SAMPLE', 'The sample was asked to fail.')
  return state === 'empty' ? [] : members
}

export async function fetchMember(id: string): Promise<Member> {
  await wait()
  const member = members.find((item) => item.id === id)
  if (!member) throw new ApiError(404, 'NOT_FOUND', 'This member no longer exists.')
  return member
}

export async function saveFact(id: string, facts: Member['facts']): Promise<Member['facts']> {
  await wait()
  const member = members.find((item) => item.id === id)
  if (!member) throw new ApiError(404, 'NOT_FOUND', 'This member no longer exists.')
  member.facts = { ...member.facts, ...facts }
  return member.facts
}
