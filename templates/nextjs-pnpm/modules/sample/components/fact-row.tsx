'use client'

import { Button, Input, useStackSheetDraft } from '@tofound/ui'
import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { useSaveFact } from '../hooks/use-members'
import { factLabels, type FactKey } from '../models/member'

/** One fact, one row: the whole row opens the field in place. */
export function FactRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <button
      type="button"
      onClick={onEdit}
      className="flex min-h-13 w-full items-center gap-3 px-4 py-3 text-left text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <span className="w-24 shrink-0 text-muted-foreground">{label}</span>
      <span className="min-w-0 flex-1 font-medium wrap-anywhere">{value}</span>
      <Pencil aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    </button>
  )
}

type FactEditorProps = { memberId: string; factKey: FactKey; value: string; onDone: () => void }

export function FactEditor({ memberId, factKey, value, onDone }: FactEditorProps) {
  const [draft, setDraft] = useState(value)
  const save = useSaveFact(memberId)
  // Closing the panel with this unsaved asks first (modules/app/workspace.tsx).
  useStackSheetDraft(draft.trim() !== value, { label: factLabels[factKey] })
  return (
    <form
      className="flex flex-col gap-3 bg-muted p-4"
      onSubmit={(event) => {
        event.preventDefault()
        save.mutate({ [factKey]: draft.trim() }, { onSuccess: onDone })
      }}
    >
      <Input
        autoFocus
        label={factLabels[factKey]}
        value={draft}
        error={save.error?.message}
        onChange={(event) => setDraft(event.target.value)}
      />
      <div className="flex gap-2">
        <Button size="small" type="submit" loading={save.isPending}>Save</Button>
        <Button size="small" variant="text" color="neutral" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  )
}
