import { Building2 } from 'lucide-react';
import PageHero from '../common/PageHero';
import AboutHeroImg from '../../assets/strategy/about-hero.png';
import { HeroReveal } from '../animations/Reveal';

const AboutHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('about-services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageHero
      eyebrow="About Xortican Techlogic"
      titlePrefix="Coimbatore's Digital"
      titleAccent="Product Engineering"
      titleSuffix="& Software Studio"
      description="Operating from Gandhipuram, Coimbatore, Xortican Techlogic unites software architecture, UI/UX design, cloud engineering, and applied AI to build reliable digital products for modern businesses."
      primaryCta={{
        label: 'Explore Our Services',
        onClick: scrollToServices,
      }}
      image={AboutHeroImg}
      imageAlt="Xortican Techlogic Engineering Team in Coimbatore"
      visualBadge={{
        label: 'Gandhipuram, Coimbatore Studio',
        tag: 'Engineering Team',
        icon: Building2,
      }}
    />
  );
};

export default AboutHero;
