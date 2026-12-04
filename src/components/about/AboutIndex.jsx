import AboutHero from './AboutHero';
import WhoWeAreSection from './WhoWeAreSection';
import MissionSection from './MissionSection';
import CapabilitiesSection from './CapabilitiesSection';
import WhyChooseSection from './WhyChooseSection';
import ProcessSection from './ProcessSection';
import VisionaryCTA from './VisionaryCTA';

const AboutIndex = () => {
  return (
    <main className="bg-white text-[#667085]">
      <AboutHero />
      <WhoWeAreSection />
      <MissionSection />
      <CapabilitiesSection />
      <WhyChooseSection />
      <ProcessSection />
      <VisionaryCTA />
    </main>
  );
};

export default AboutIndex;
