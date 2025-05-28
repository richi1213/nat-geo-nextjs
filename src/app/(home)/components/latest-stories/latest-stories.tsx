import { Suspense } from 'react'
import { GeneralHeading, ArticlesGrid, TodaysPicks } from '.'
import { Loading } from '@/components/ui'

export const LastestStories: React.FC = () => {
  return (
    <section className='flex justify-center bg-background px-4 py-8 text-foreground'>
      <div className='w-full max-w-5xl'>
        <GeneralHeading />
        <div className='mt-6 grid gap-4 lg:grid-cols-12'>
          <Suspense fallback={<Loading />}>
            <TodaysPicks />
          </Suspense>
          <Suspense fallback={<Loading />}>
            <ArticlesGrid />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
