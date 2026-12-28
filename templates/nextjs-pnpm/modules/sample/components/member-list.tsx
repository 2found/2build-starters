'use client'

import { Alert, Button, EmptyState, IOSListGroup, IOSListItem, Skeleton } from '@tofound/ui'
import { Users } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useMembers } from '../hooks/use-members'
import { useOpenMember } from './member-record'

export function MemberListSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading members" className="flex flex-col gap-px overflow-hidden rounded-xl bg-card">
      {[0, 1].map((row) => (
        <div key={row} className="flex flex-col gap-2 p-4">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
      ))}
    </div>
  )
}

export function MemberList() {
  const members = useMembers(useSearchParams().get('state'))
  const openMember = useOpenMember()

  if (members.isPending) return <MemberListSkeleton />
  if (members.isError)
    return (
      <Alert
        variant="error"
        title="Members could not be loaded"
        description={members.error.message}
        action={<Button size="small" variant="outlined" color="neutral" loading={members.isFetching} onClick={() => members.refetch()}>Try again</Button>}
      />
    )
  if (members.data.length === 0)
    return <EmptyState icon={<Users />} title="No members yet" description="People appear here once they join." />

  return (
    <IOSListGroup>
      {members.data.map((member) => (
        <IOSListItem key={member.id} title={member.name} subtitle={member.facts.role} onClick={() => openMember(member)} />
      ))}
    </IOSListGroup>
  )
}
