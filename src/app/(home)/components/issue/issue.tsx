import { Suspense } from 'react'
import { InThisIssue, IssueGeneralHeading, IssueGrid } from '.'
import { Loading } from '@/components/ui'

export const Issue: React.FC = () => {
  return (
    <section className='flex justify-center bg-background px-4 py-14 text-foreground'>
      <div className='w-full max-w-5xl'>
        <IssueGeneralHeading />
        <div className='mt-6 grid gap-4 lg:grid-cols-12'>
          <Suspense fallback={<Loading />}>
            <IssueGrid />
          </Suspense>

          <Suspense fallback={<Loading />}>
            <InThisIssue />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
