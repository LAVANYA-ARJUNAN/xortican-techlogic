import React from 'react'
import HomeHero from './HomeHero'
import DynamicServiceHero from './DynamicServiceHero'
import ProcessSection from './ProcessSection'
import ImpactSection from './ImpactSection'

const HomeIndex = () => {
  return (
    <div>
      <HomeHero/>
      <DynamicServiceHero/>
      <ProcessSection/>
      <ImpactSection/>
    </div>
  )
}

export default HomeIndex
