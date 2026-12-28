'use client'

import { Alert, Avatar, Button, IOSListGroup, IOSListItem, Skeleton, useStackSheet, useStackSheetPanelId } from '@tofound/ui'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useMember } from '../hooks/use-members'
import { factLabels, splitFacts, type FactKey } from '../models/member'
import { FactEditor, FactRow } from './fact-row'

const panelId = (id: string) => `member:${id}`

export function useOpenMember() {
  const { panels, push, close } = useStackSheet()
  const parentId = useStackSheetPanelId()
  return ({ id, name }: { id: string; name: string }) => {
    // Already open lower in the stack: go back to it instead of stacking it twice.
    const index = panels.findIndex((panel) => panel.id === panelId(id) && !panel.closing)
    if (index >= 0) close(index + 1)
    else push({ id: panelId(id), parentId, title: name, content: <MemberRecord id={id} /> })
  }
}

// Order of blocks: who this is to the reader, the facts, then related records.
// See "Showing a record in a panel" in node_modules/@tofound/ui/UI_GUIDE.md.
export function MemberRecord({ id }: { id: string }) {
  const { data: member, error, isFetching, refetch } = useMember(id)
  const openMember = useOpenMember()
  const [editing, setEditing] = useState<FactKey | null>(null)

  if (!member && error)
    return (
      <Alert
        className="m-5"
        variant="error"
        title="This member could not be loaded"
        description={error.message}
        action={<Button size="small" variant="outlined" color="neutral" loading={isFetching} onClick={() => refetch()}>Try again</Button>}
      />
    )
  if (!member) return <RecordSkeleton />

  const { known, missing } = splitFacts(member.facts)
  const rows = editing && !known.includes(editing) ? [...known, editing] : known
  const unset = missing.filter((key) => key !== editing)
  return (
    <div className="flex flex-col gap-5 p-5">
      <section className="flex items-center gap-4 rounded-xl bg-card p-4">
        <Avatar size="lg" name={member.name} alt="" />
        <div className="min-w-0">
          <p className="text-xl font-semibold text-primary">{member.standing}</p>
          <p className="text-sm text-muted-foreground">{member.summary}</p>
        </div>
      </section>

      <section aria-label="Details" className="divide-y divide-border overflow-hidden rounded-xl bg-card">
        {rows.map((key) =>
          key === editing ? (
            <FactEditor key={key} memberId={id} factKey={key} value={member.facts[key] ?? ''} onDone={() => setEditing(null)} />
          ) : (
            <FactRow key={key} label={factLabels[key]} value={member.facts[key]!} onEdit={() => setEditing(key)} />
          ),
        )}
        {unset.length > 0 && (
          <div className="flex flex-wrap gap-2 p-4">
            <p className="w-full text-sm text-muted-foreground">Not filled in yet</p>
            {unset.map((key) => (
              <Button key={key} size="small" variant="outlined" color="neutral" icon={<Plus />} onClick={() => setEditing(key)}>
                {factLabels[key]}
              </Button>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="font-semibold">Works with</h3>
        <IOSListGroup>
          {member.related.map((other) => (
            <IOSListItem key={other.id} title={other.name} value={other.relation} onClick={() => openMember(other)} />
          ))}
        </IOSListGroup>
      </section>
    </div>
  )
}

function RecordSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading member" className="flex flex-col gap-5 p-5">
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-52 rounded-xl" />
    </div>
  )
}
