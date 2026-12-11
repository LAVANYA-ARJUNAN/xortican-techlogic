import { Cpu, Globe, Layers, Rocket, Sparkles, Star, TrendingUp, Zap } from 'lucide-react';
import PageHero from '../common/PageHero';
import { HighlightWord } from '../common/SectionHeading';
import HeroRealImg from '../../assets/home/hero-real.jpg';

const TRUST_INDICATORS = [
  { label: 'Innovation Driven', icon: Sparkles },
  { label: 'Modern Technology', icon: Cpu },
  { label: 'Scalable Solutions', icon: Layers },
];

const HERO_FLOATING_BADGES = [
  {
    title: '150+',
    subtitle: 'Projects Delivered',
    icon: Rocket,
    floatDelay: '0s',
    positionClass: 'flex top-2 left-2 sm:-top-3 sm:-left-4',
  },
  {
    title: '4.9/5',
    subtitle: 'Client Rating',
    icon: Star,
    floatDelay: '0.9s',
    positionClass: 'hidden md:flex -top-3 -right-3 xl:-right-4',
  },
  {
    title: 'AI-Powered',
    subtitle: 'Solutions',
    icon: Zap,
    pulseDot: true,
    floatDelay: '1.7s',
    positionClass: 'hidden lg:flex top-1/2 -translate-y-1/2 -left-6 xl:-left-8',
  },
  {
    title: '98%',
    subtitle: 'Client Retention',
    icon: TrendingUp,
    floatDelay: '2.4s',
    positionClass: 'flex bottom-[62px] right-2 sm:bottom-[68px] sm:-right-4',
  },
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
      floatingBadges={HERO_FLOATING_BADGES}
      visualBadge={{
        label: 'Web, Cloud & AI Product Studio',
        tag: 'Enterprise Systems',
        icon: Globe,
      }}
    />
  );
};

export default HomeHero;
