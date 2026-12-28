import { Suspense } from 'react'
import { MemberList, MemberListSkeleton } from './components/member-list'

// A screen to copy from: a list, a record in a panel, and its loading, empty and
// error states (/sample?state=empty, /sample?state=error). Delete app/sample,
// modules/sample and qk.sampleMember* once the product has a screen of its own.
export default function SamplePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 p-6">
      <h1 className="text-2xl font-semibold">Members</h1>
      <Suspense fallback={<MemberListSkeleton />}>
        <MemberList />
      </Suspense>
    </main>
  )
}
