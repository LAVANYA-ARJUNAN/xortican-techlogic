import HomeHero from './HomeHero';
import DynamicServiceHero from './DynamicServiceHero';
import HomeAboutSection from './HomeAboutSection';
import HomePortfolioSection from './HomePortfolioSection';
import HomeTechSection from './HomeTechSection';
import ProcessSection from './ProcessSection';
import ImpactSection from './ImpactSection';

const HomeIndex = () => {
  return (
    <div>
      <HomeHero />
      <DynamicServiceHero />
      <HomeAboutSection />
      <HomePortfolioSection />
      <HomeTechSection />
      <ProcessSection />
      <ImpactSection />
    </div>
  );
};

export default HomeIndex;
