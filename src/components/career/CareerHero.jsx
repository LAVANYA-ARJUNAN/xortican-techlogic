import { Users } from 'lucide-react';
import PageHero from '../common/PageHero';
import CareerHeroImg from '../../assets/strategy/career-hero.jpg';
import { HeroReveal } from '../animations/Reveal';

const CareerHero = ({ onExploreRoles, onPitchProfile }) => {
  return (
    <PageHero
      eyebrow="Careers At Xortican"
      titlePrefix="Build Meaningful"
      titleAccent="Digital Software"
      titleSuffix="With Us"
      description="From our engineering studio in Gandhipuram, Coimbatore, Xortican Techlogic builds custom web applications, CRM/ERP platforms, UI/UX systems, and applied AI tools. Join a team that values clean craft and practical engineering."
      primaryCta={{
        label: 'Explore Open Roles',
        onClick: onExploreRoles,
      }}
      secondaryCta={{
        label: 'Pitch Your Profile',
        onClick: onPitchProfile,
      }}
      image={CareerHeroImg}
      imageAlt="Xortican Engineering Team Culture"
      visualBadge={{
        label: 'Craft-Driven Engineering Culture',
        tag: 'Coimbatore Studio',
        icon: Users,
      }}
    />
  );
};

export default CareerHero;
