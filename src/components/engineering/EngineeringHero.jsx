import { Code2 } from 'lucide-react';
import PageHero from '../common/PageHero';
import EngineeringHeroImg from '../../assets/strategy/engineering-hero.jpg';

const ENGINEERING_META = [
  {
    label: 'Core Stack',
    value: 'React · Next.js · Node.js · Python',
    tone: 'cyan',
  },
  {
    label: 'Engineering Hub',
    value: 'Gandhipuram, Coimbatore',
    tone: 'orange',
  },
];

const EngineeringHero = () => {
  return (
    <PageHero
      eyebrow="Software Engineering Studio"
      titlePrefix="Full-Stack Software"
      titleAccent="Engineering"
      description="Xortican Techlogic builds responsive frontend interfaces, reliable backend APIs, custom CRM/ERP portals, mobile applications, and cloud deployments engineered for daily operational stability."
      primaryCta={{
        label: 'Explore Our Tech Stack',
        to: '/technologies',
      }}
      secondaryCta={{
        label: 'Discuss Technical Scope',
        to: '/contact',
      }}
      metaItems={ENGINEERING_META}
      image={EngineeringHeroImg}
      imageAlt="Xortican Software Engineering Workspace"
      visualBadge={{
        label: 'Web, API, Mobile & Cloud Engineering',
        tag: 'Full-Stack Delivery',
        icon: Code2,
      }}
    />
  );
};

export default EngineeringHero;
