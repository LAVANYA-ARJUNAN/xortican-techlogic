import { Server } from 'lucide-react';
import PageHero from '../common/PageHero';
import SolutionHeroImg from '../../assets/strategy/solution-hero.png';

const SolutionHero = () => {
  return (
    <PageHero
      eyebrow="Tailored Architecture"
      titlePrefix="Precision"
      titleAccent="Engineered"
      titleSuffix="Solutions"
      description="From complex cloud infrastructure to bespoke enterprise software, we build the technical foundations that power industry leaders."
      primaryCta={{
        label: 'Book a Consultation',
        to: '/contact',
      }}
      secondaryCta={{
        label: 'Technical Specs',
        onClick: () =>
          document.getElementById('solution-services')?.scrollIntoView({ behavior: 'smooth' }),
      }}
      image={SolutionHeroImg}
      imageAlt="Xortican Enterprise Solutions"
      visualBadge={{
        label: 'Bespoke Enterprise & Cloud Systems',
        tag: 'Architecture',
        icon: Server,
      }}
    />
  );
};

export default SolutionHero;
