import { Button, Card } from '@tofound/ui'

// Server component: renders the same bytes for every viewer. Viewer-specific
// state belongs in a client island (see docs/ARCHITECT-WEB.md).
export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold">__PROJECT_NAME__</h1>
      <Card bodyClassName="flex flex-col items-start gap-4 p-5">
        <p className="text-muted-foreground">
          Edit <code className="font-mono text-foreground">modules/home/page.tsx</code>. Read
          AGENTS.md before changing structure and DESIGN.md before changing visuals.
        </p>
        <Button variant="outlined" color="neutral" href="/sample">See the sample screen</Button>
      </Card>
    </main>
  )
}
