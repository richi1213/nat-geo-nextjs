import { VideoPromoWrapper, NatGeoTvHeading, Shows } from '.'

export const Tv: React.FC = async () => {
  return (
    <section className='flex flex-col justify-center bg-background py-8 text-foreground'>
      <VideoPromoWrapper />
      {/* <DiscoverMore /> */}
      <NatGeoTvHeading />
      <Shows />
    </section>
  )
}
