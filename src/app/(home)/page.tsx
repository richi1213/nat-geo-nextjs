import { Tv, LastestStories, Travel, Issue, ImpactIntro } from './components'

export const dynamic = 'force-static'

const Home = () => {
  return (
    <div>
      <LastestStories />
      <Tv />
      <Travel />
      <Issue />
      <ImpactIntro />
    </div>
  )
}

export default Home
