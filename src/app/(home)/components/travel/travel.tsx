import { ExpeditionGrid, LatestStories, TravelHeading, TravelLayout } from '.'

export const Travel: React.FC = async () => {
  return (
    <TravelLayout>
      <div className='mx-auto max-w-5xl px-4'>
        <TravelHeading />
        <div className='mt-6 grid gap-4 lg:grid-cols-12'>
          <ExpeditionGrid />

          <LatestStories />
        </div>
      </div>
    </TravelLayout>
  )
}
