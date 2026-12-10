import { Cpu } from 'lucide-react';
import PageHero from '../common/PageHero';
import AIDataHeroImg from '../../assets/strategy/ai-data-hero.jpg';

const AI_META = [
  {
    label: 'AI & Backend Core',
    value: 'Python · FastAPI · LangChain',
    tone: 'cyan',
  },
  {
    label: 'Data & BI Layer',
    value: 'PostgreSQL · ETL · Dashboards',
    tone: 'orange',
  },
];

const AIDataHero = () => {
  return (
    <PageHero
      eyebrow="Applied AI & Data Solutions"
      titlePrefix="Applied AI &"
      titleAccent="Data Engineering"
      description="Xortican Techlogic integrates practical machine learning models, grounded RAG workflows, interactive KPI dashboards, and structured ETL pipelines directly into modern web platforms."
      primaryCta={{
        label: 'Explore Capabilities',
        icon: 'down',
        onClick: () =>
          document.getElementById('ai-data-offerings')?.scrollIntoView({ behavior: 'smooth' }),
      }}
      secondaryCta={{
        label: 'Discuss an AI Use Case',
        to: '/contact',
      }}
      metaItems={AI_META}
      image={AIDataHeroImg}
      imageAlt="Xortican Applied AI and Data Pipelines"
      visualBadge={{
        label: 'Grounded RAG, ML & BI Pipelines',
        tag: 'Data Intelligence',
        icon: Cpu,
      }}
    />
  );
};

export default AIDataHero;
