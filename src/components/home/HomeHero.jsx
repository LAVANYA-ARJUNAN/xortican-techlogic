import { Cpu, Globe, Layers, Sparkles } from 'lucide-react';
import PageHero from '../common/PageHero';
import { HighlightWord } from '../common/SectionHeading';
import HeroRealImg from '../../assets/home/hero-real.jpg';

const TRUST_INDICATORS = [
  { label: 'Innovation Driven', icon: Sparkles },
  { label: 'Modern Technology', icon: Cpu },
  { label: 'Scalable Solutions', icon: Layers },
];

const HomeHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('services-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageHero
      eyebrow="BUILDING DIGITAL EXCELLENCE"
      title={
        <>
          Building the Future
          <br />
          Through <HighlightWord className="font-bold">Innovation.</HighlightWord>
        </>
      }
      description="We create innovative digital solutions that help businesses grow, transform, and succeed through technology."
      primaryCta={{
        label: 'Explore Our Services',
        onClick: scrollToServices,
      }}
      secondaryCta={{
        label: 'Learn More',
        to: '/about',
      }}
      metaItems={TRUST_INDICATORS}
      image={HeroRealImg}
      imageAlt="Modern software engineering studio displaying digital architecture and analytics"
      visualBadge={{
        label: 'Web, Cloud & AI Product Studio',
        tag: 'Enterprise Systems',
        icon: Globe,
      }}
    />
  );
};

export default HomeHero;
