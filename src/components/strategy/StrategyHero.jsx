import { Compass } from 'lucide-react';
import PageHero from '../common/PageHero';
import Hero from '../../assets/strategy/main-hero.jpg';

const StrategyHero = () => {
  return (
    <PageHero
      eyebrow="Digital & Product Strategy"
      titlePrefix="Clarity Before Code:"
      titleAccent="Strategic Direction"
      description="Xortican Techlogic helps businesses align product vision, user workflows, and technology architecture before engineering begins—reducing rework and keeping digital investments focused on real outcomes."
      primaryCta={{
        label: 'Book Strategy Consultation',
        to: '/contact',
      }}
      secondaryCta={{
        label: 'Explore Design Thinking',
        to: '/methods/design-thinking',
      }}
      image={Hero}
      imageAlt="Xortican Techlogic Digital Product Strategy Session"
      visualBadge={{
        label: 'Roadmapping, Discovery & Scoping',
        tag: 'Advisory Practice',
        icon: Compass,
      }}
    />
  );
};

export default StrategyHero;
