import HomeHero from './HomeHero';
import OverviewPillarsSection from './OverviewPillarsSection';
import ServicesSection from './ServicesSection';
import AboutSection from './AboutSection';
import DevelopmentProcessSection from './DevelopmentProcessSection';
import ProjectsSection from './ProjectsSection';
import WhyChooseSection from './WhyChooseSection';
import FinalCtaSection from './FinalCtaSection';

const HomeIndex = () => {
  return (
    <div>
      <HomeHero />
      <OverviewPillarsSection />
      <ServicesSection />
      <AboutSection />
      <DevelopmentProcessSection />
      <ProjectsSection />
      <WhyChooseSection />
      <FinalCtaSection />
    </div>
  );
};

export default HomeIndex;
