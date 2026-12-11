import AboutHero from './AboutHero';
import WhoWeAreSection from './WhoWeAreSection';
import MissionSection from './MissionSection';
import CapabilitiesSection from './CapabilitiesSection';
import WhyChooseSection from './WhyChooseSection';
import ProcessSection from './ProcessSection';
import VisionaryCTA from './VisionaryCTA';

const AboutIndex = () => {
  return (
    <main className="bg-[#120D24] text-[#9CA3AF]">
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
