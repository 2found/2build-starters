'use client'

import { StackSheet, useConfirm } from '@tofound/ui'

const labels = { back: 'Back', close: 'Close', expandPanel: 'Reopen this panel' }

// The one stack of panels of the app. Open a panel with useStackSheet().push();
// a form in it registers its unsaved input with useStackSheetDraft().
export function Workspace({ children }: { children: React.ReactNode }) {
  const { confirm, confirmDialog } = useConfirm()
  return (
    <StackSheet
      labels={labels}
      resizable={false}
      classNames={{ panel: 'bg-background', title: 'whitespace-normal' }}
      confirmDiscard={(drafts) =>
        confirm({
          title: 'Discard unsaved changes?',
          description: drafts.map((draft) => draft.label).filter(Boolean).join(', '),
          confirmText: 'Discard',
          cancelText: 'Keep editing',
          tone: 'warning',
        })
      }
    >
      {children}
      {confirmDialog}
    </StackSheet>
  )
}
