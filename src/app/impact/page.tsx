import { ImpactHero, WhatWeDo, ImpactStories } from './components'

export const dynamic = 'force-static'

const Impact = () => {
  return (
    <div className='bg-foreground'>
      <ImpactHero />
      <WhatWeDo />
      <ImpactStories />
    </div>
  )
}

export default Impact
