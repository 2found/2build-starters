import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { qk } from '@/lib/query/keys'
import { fetchMember, fetchMembers, saveFact } from '../lib/api/members'
import type { Member } from '../models/member'

export function useMembers(state: string | null) {
  return useQuery({ queryKey: qk.sampleMembers(state), queryFn: () => fetchMembers(state) })
}

export function useMember(id: string) {
  return useQuery({ queryKey: qk.sampleMember(id), queryFn: () => fetchMember(id) })
}

export function useSaveFact(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (facts: Member['facts']) => saveFact(id, facts),
    onSuccess: (facts) =>
      queryClient.setQueryData<Member>(qk.sampleMember(id), (member) => member && { ...member, facts }),
  })
}
