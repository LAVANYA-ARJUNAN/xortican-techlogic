import { Layers } from 'lucide-react';
import PageHero from '../common/PageHero';
import PortfolioHeroImg from '../../assets/strategy/portfolio-hero.jpg';
import { CountUp, HeroReveal } from '../animations/Reveal';

const PORTFOLIO_STATS = [
  { val: '150+', label: 'Projects Delivered' },
  { val: '40+', label: 'Industry Verticals' },
  { val: '98%', label: 'Satisfaction' },
  { val: '24', label: 'Global Clients' },
];

const PortfolioHero = () => {
  return (
    <PageHero
      eyebrow="Live Projects & Case Studies"
      titlePrefix="Crafted With"
      titleAccent="Precision"
      titleSuffix=", Built To Last."
      description="Every project in our portfolio is a testament to engineering discipline and creative vision. From high-performance web apps to AI-powered platforms — we build digital products that make an impact."
      primaryCta={{
        label: 'View All Projects',
        onClick: () =>
          document.getElementById('portfolio-work')?.scrollIntoView({ behavior: 'smooth' }),
      }}
      secondaryCta={{
        label: 'Start a Project',
        to: '/contact',
      }}
      stats={PORTFOLIO_STATS}
      image={PortfolioHeroImg}
      imageAlt="Xortican Product Engineering Studio"
      visualBadge={{
        label: 'Web, Mobile, SaaS & AI Case Studies',
        tag: 'Selected Work',
        icon: Layers,
      }}
    />
  );
};

export default PortfolioHero;
