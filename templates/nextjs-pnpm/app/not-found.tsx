import { Button, EmptyState } from '@tofound/ui'

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center p-6">
      <EmptyState
        size="lg"
        titleAs="h1"
        title="Page not found"
        description="The page you asked for does not exist."
        action={<Button href="/">Back home</Button>}
      />
    </main>
  )
}
