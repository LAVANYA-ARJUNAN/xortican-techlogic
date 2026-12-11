import { Cpu, Globe, Layers, Sparkles } from 'lucide-react';
import PageHero from '../common/PageHero';
import { HighlightWord } from '../common/SectionHeading';
import HeroRealImg from '../../assets/home/hero-real.jpg';
import { CountUp, HeroReveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

const HERO_STATS = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '85+', label: 'Global Clients' },
  { value: '99.9%', label: 'Uptime & SLA' },
  { value: '4.9/5', label: 'Client Ratings' },
];

const CLIENT_AVATARS = [
  { initials: 'AK', bg: 'from-cyan-400 to-blue-500' },
  { initials: 'SR', bg: 'from-purple-400 to-pink-500' },
  { initials: 'MJ', bg: 'from-amber-400 to-orange-500' },
  { initials: 'DN', bg: 'from-emerald-400 to-teal-500' },
];

const StarSparkle = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`pointer-events-none text-white animate-twinkle ${className}`}
  >
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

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
