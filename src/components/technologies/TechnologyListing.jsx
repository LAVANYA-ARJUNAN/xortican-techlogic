import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  TrendingUp,
  ShieldCheck,
  Blocks,
  Code2,
  Sparkles,
  Monitor,
  Server,
  Database,
  PenTool,
  Wrench,
  Cloud,
  Cpu,
  Layers,
} from 'lucide-react';
import TechnologyHeroImg from '../../assets/strategy/technology-hero.jpg';
import FrontendImg from '../../assets/course/Frontend.jpg';
import AppDevImg from '../../assets/course/App Development.jpg';
import AIImg from '../../assets/course/AI&ML.jpg';
import CloudImg from '../../assets/course/Cloud Computing .jpg';
import CloudInfraImg from '../../assets/course/Cloud.jpg';
import UIUXImg from '../../assets/course/UIUX.jpg';
import ResponsiveImg from '../../assets/course/Responsive.jpg';
import StrategyHeroImg from '../../assets/strategy/main-hero.jpg';
import EngineeringHeroImg from '../../assets/strategy/engineering-hero.jpg';
import DesignHeroImg from '../../assets/strategy/design-hero.jpg';
import AiDataHeroImg from '../../assets/strategy/ai-data-hero.jpg';
import SolutionsHeroImg from '../../assets/strategy/solutions-hero.jpg';
import HomeHeroPoster from '../../assets/home/HomeHeroPoster.png';
import WebAppDevImg from '../../assets/technologies/web-app-dev.jpg';
import EnterpriseSoftwareImg from '../../assets/technologies/enterprise-software.jpg';
import ApiBackendImg from '../../assets/technologies/api-backend.jpg';
import CloudAppsImg from '../../assets/technologies/cloud-apps.jpg';
import DataDrivenImg from '../../assets/technologies/data-driven.jpg';
import AiPoweredImg from '../../assets/technologies/ai-powered.jpg';
import TechLogo from './TechLogo';
import { slugByTechName, techCategoriesById } from '../../data/technologiesData';
import { HeroReveal } from '../animations/Reveal';

const CATEGORY_IMAGES = {
  frontend: FrontendImg,
  backend: EngineeringHeroImg,
  database: ResponsiveImg,
  'ui-ux-tools': UIUXImg,
  'dev-tools': AppDevImg,
  deployment: CloudImg,
  programming: StrategyHeroImg,
  frameworks: DesignHeroImg,
  'ai-ml': AIImg,
  cloud: CloudInfraImg,
  devops: HomeHeroPoster,
  'data-analytics': AiDataHeroImg,
};

const CATEGORY_ICONS = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  'ui-ux-tools': PenTool,
  'dev-tools': Wrench,
  deployment: Cloud,
  programming: Code2,
  frameworks: Layers,
  'ai-ml': Cpu,
};

const TECH_DOMAINS = Object.values(techCategoriesById).map((cat) => ({
  ...cat,
  image: CATEGORY_IMAGES[cat.id] || SolutionsHeroImg,
  icon: CATEGORY_ICONS[cat.id] || Code2,
}));

const TECHNOLOGY_CAPABILITIES = [
  {
    code: '01',
    title: 'Web Application Development',
    image: WebAppDevImg,
    description:
      'We build fast, responsive, and conversion-focused web applications using React.js, Angular, Vue.js, and TypeScript—helping businesses deliver seamless digital experiences across every device.',
  },
  {
    code: '02',
    title: 'Enterprise Software Solutions',
    image: EnterpriseSoftwareImg,
    description:
      'We engineer secure, modular enterprise platforms powered by Java, .NET, C#, and PostgreSQL to streamline operations, automate internal workflows, and support multi-team scale.',
  },
  {
    code: '03',
    title: 'API & Backend Development',
    image: ApiBackendImg,
    description:
      'We design high-concurrency REST and GraphQL backends with Node.js, Python, Django, Laravel, and Golang—ensuring reliable data exchange and low-latency integrations.',
  },
  {
    code: '04',
    title: 'Cloud-Based Applications',
    image: CloudAppsImg,
    description:
      'We architect auto-scaling, fault-tolerant cloud systems on AWS, Microsoft Azure, and Google Cloud to maximize uptime, optimize infrastructure costs, and enable global reach.',
  },
  {
    code: '05',
    title: 'Data-Driven Solutions',
    image: DataDrivenImg,
    description:
      'We unify operational data across MySQL, MongoDB, PostgreSQL, and Power BI into real-time dashboards and reporting pipelines that empower faster executive decision-making.',
  },
  {
    code: '06',
    title: 'AI-Powered Applications',
    image: AiPoweredImg,
    description:
      'We integrate Python-based Machine Learning models, predictive analytics, and intelligent automation into production software to unlock forecasting, personalization, and efficiency.',
  },
];

const INDUSTRY_SOLUTIONS = [
  {
    industry: 'Healthcare',
    description:
      'HIPAA-aligned patient portals, telehealth platforms, and clinical analytics tools engineered for data privacy and uninterrupted availability.',
    applications: ['React.js', 'Python', 'PostgreSQL', 'AWS'],
  },
  {
    industry: 'E-commerce & Retail',
    description:
      'High-converting storefronts, real-time inventory sync, and personalized recommendation engines built to handle peak seasonal traffic.',
    applications: ['React.js', 'Node.js', 'MongoDB', 'Laravel'],
  },
  {
    industry: 'Education & E-learning',
    description:
      'Interactive learning management systems, live virtual classrooms, and student progress analytics designed for engagement at scale.',
    applications: ['TypeScript', 'Django', 'PostgreSQL', 'Google Cloud'],
  },
  {
    industry: 'Banking & Finance',
    description:
      'High-integrity transaction engines, compliance reporting dashboards, and fraud detection pipelines built with strict security controls.',
    applications: ['Java', '.NET', 'PostgreSQL', 'Microsoft Azure'],
  },
  {
    industry: 'Logistics & Transportation',
    description:
      'Real-time fleet tracking, route optimization APIs, and automated warehouse dispatch platforms for end-to-end supply chain visibility.',
    applications: ['Golang', 'Kotlin', 'MongoDB', 'AWS'],
  },
  {
    industry: 'Manufacturing',
    description:
      'Predictive maintenance systems, ERP integrations, and production KPI dashboards that reduce downtime and improve plant throughput.',
    applications: ['C#', 'Power BI', 'Machine Learning', 'Microsoft Azure'],
  },
];

const TECHNOLOGY_APPROACH = [
  {
    number: '01',
    title: 'Performance & Speed',
    description:
      'Every millisecond counts. We optimize rendering, database queries, and network payloads for instant responsiveness.',
    icon: Zap,
    spanClass: 'md:col-span-2 lg:col-span-2',
    tag: 'Low-Latency Execution',
  },
  {
    number: '02',
    title: 'Scalability',
    description:
      'Architectures designed to grow effortlessly from initial launch to millions of concurrent requests.',
    icon: TrendingUp,
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    number: '03',
    title: 'Security & Reliability',
    description:
      'Zero-trust practices, encrypted data pipelines, and automated testing built into every layer of the stack.',
    icon: ShieldCheck,
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    number: '04',
    title: 'Flexibility',
    description:
      'Modular, API-first systems that adapt quickly to new integrations, markets, and evolving business models.',
    icon: Blocks,
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    number: '05',
    title: 'Maintainability',
    description:
      'Clean, strongly typed, and well-documented codebases that keep long-term engineering velocity high.',
    icon: Code2,
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    number: '06',
    title: 'Continuous Innovation',
    description:
      'Pragmatic adoption of emerging cloud, AI, and frontend tooling that creates measurable competitive advantage.',
    icon: Sparkles,
    spanClass: 'md:col-span-2 lg:col-span-3',
    wide: true,
    tag: 'Future-Ready Stack',
  },
];

const PRODUCT_JOURNEY_STAGES = [
  {
    stage: '01',
    title: 'Discovery & Planning',
    description:
      'We align on business objectives, user needs, technical constraints, and delivery milestones before writing a single line of code.',
    deliverables: ['Requirements Audit', 'Technical Roadmap', 'Scope Definition'],
  },
  {
    stage: '02',
    title: 'Technology Selection',
    description:
      'We choose the optimal languages, frameworks, databases, and cloud platforms based on performance, maintainability, and long-term scale.',
    deliverables: ['Stack Evaluation', 'Cost Modeling', 'Risk Assessment'],
  },
  {
    stage: '03',
    title: 'Architecture Design',
    description:
      'We blueprint modular system components, API contracts, database schemas, and cloud security boundaries for resilient execution.',
    deliverables: ['System Blueprint', 'Data Modeling', 'API Specification'],
  },
  {
    stage: '04',
    title: 'Development & Integration',
    description:
      'Our engineers build frontend interfaces, backend services, and third-party integrations in iterative sprints with clean, tested code.',
    deliverables: ['Agile Sprints', 'API Integration', 'CI/CD Pipelines'],
  },
  {
    stage: '05',
    title: 'Quality Assurance',
    description:
      'Every feature undergoes automated testing, performance benchmarking, security checks, and cross-device validation before release.',
    deliverables: ['Automated Testing', 'Load & Security Audit', 'Cross-Device QA'],
  },
  {
    stage: '06',
    title: 'Launch & Optimization',
    description:
      'We deploy with zero-downtime release pipelines, monitor real-time telemetry, and continuously optimize speed, reliability, and features.',
    deliverables: ['Production Rollout', 'Live Monitoring', 'Continuous Tuning'],
  },
];

const TechnologyListing = ({ onSelectTechnology }) => {
  const [showAll, setShowAll] = useState(false);
  const visibleDomains = showAll ? TECH_DOMAINS : TECH_DOMAINS.slice(0, 6);

  return (
    <div className="bg-[#120D24] text-[#9CA3AF] w-full overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
        <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <HeroReveal direction="down" delay={0.04} distance={18}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
                Modern Tech Stack
              </span>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.12} distance={24}>
              <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
                Building With{' '}
                <span className="heading-highlight text-[#A855F7]">Modern</span>{' '}
                Technologies
              </h1>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.22} distance={20}>
              <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
                Get experts in modern technologies. Explore the tools, languages, and frameworks we use to build powerful, scalable digital solutions.
              </p>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.3} distance={18} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('tech-stack')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98] text-center"
              >
                Explore Technologies →
              </button>

              <Link
                to="/contact"
                className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors text-center"
              >
                Hire Developers
              </Link>
            </HeroReveal>
          </div>

          <HeroReveal direction="right" delay={0.16} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={TechnologyHeroImg}
                alt="Xortican Modern Tech Stack"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. TECH STACK GRID */}
      <section id="tech-stack" className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] w-full overflow-hidden border-b border-white/10">
        <div className="container">
          <div className="mb-14 md:mb-16 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              What We Use
            </span>
            <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Our <span className="heading-highlight text-[#22D3EE]">Tech Stack</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleDomains.map((domain) => (
              <div
                key={domain.id}
                className="group bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col"
              >
                <div className="relative w-full h-48 overflow-hidden shrink-0">
                  <img
                    src={domain.image}
                    alt={domain.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-[#22D3EE] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      {domain.label}
                    </span>
                  </div>
                </div>

                <div className="relative flex-1 p-7 flex flex-col justify-between bg-[#120D24]">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#A855F7] transition-colors">
                      {domain.title}
                    </h3>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">
                      {domain.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {domain.techs.map((techName) => {
                        const slug = slugByTechName[techName];
                        return (
                          <button
                            key={techName}
                            type="button"
                            onClick={() => slug && onSelectTechnology(slug)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium pl-1.5 pr-3 py-1 rounded-full bg-[#0B0816] border border-white/10 text-white hover:bg-[#2D1B4E] hover:border-[#A855F7]/40 hover:text-[#A855F7] transition-colors cursor-pointer"
                          >
                            <TechLogo name={techName} />
                            <span>{techName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <Link
                      to={`/technologies?category=${domain.id}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#A855F7] hover:text-[#9333EA] transition-colors"
                    >
                      <span>View Category Details</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>{showAll ? 'Show Core 6 Categories' : 'View All Technology Categories'}</span>
              <span>{showAll ? '↑' : '↓'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGIES BY INDUSTRY */}
      <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                Domain Expertise
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                Technologies by <span className="heading-highlight text-[#22D3EE]">Industry</span>
              </h2>
            </div>
            <p className="text-[#9CA3AF] text-sm max-w-md leading-relaxed">
              Tailored software stacks designed around the regulatory, performance, and operational demands of your sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((item) => (
              <div
                key={item.industry}
                className="p-8 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3">{item.industry}</h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">{item.description}</p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-3">
                    Applied Stack
                  </p>
                  <div className="flex flex-wrap gap-2 items-start content-start min-h-[64px]">
                    {item.applications.map((techName) => {
                      const slug = slugByTechName[techName];
                      return (
                        <button
                          key={techName}
                          type="button"
                          onClick={() => slug && onSelectTechnology(slug)}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-white hover:bg-[#2D1B4E] hover:border-[#A855F7]/40 hover:text-[#A855F7] transition-colors cursor-pointer"
                        >
                          {techName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY CAPABILITIES */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              What We Build
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Technology <span className="heading-highlight text-[#22D3EE]">Capabilities</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="group bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col"
              >
                <div className="relative w-full h-44 overflow-hidden">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-xs font-bold text-[#22D3EE] shadow-xs">
                    {cap.code}
                  </span>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">{cap.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR TECHNOLOGY APPROACH */}
      <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="mb-14 md:mb-16 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              Engineering Principles
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Our Technology <span className="heading-highlight text-[#22D3EE]">Approach</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_APPROACH.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.number}
                  className={`group relative rounded-2xl border border-white/10 bg-[#0B0816] hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 p-8 flex flex-col justify-between ${principle.spanClass}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      {principle.tag && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE] px-3 py-1 rounded-full bg-[#16243B]">
                          {principle.tag}
                        </span>
                      )}
                    </div>

                    <span className="text-3xl font-bold text-white/10 group-hover:text-[#A855F7]/30 transition-colors select-none">
                      {principle.number}
                    </span>
                  </div>

                  <div className={principle.wide ? 'lg:flex lg:items-end lg:justify-between lg:gap-10' : ''}>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#A855F7] transition-colors">
                        {principle.title}
                      </h3>
                      <p className={`text-sm text-[#9CA3AF] leading-relaxed ${principle.wide ? 'max-w-2xl' : ''}`}>
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FROM IDEA TO DIGITAL PRODUCT */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                Delivery Lifecycle
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                From Idea to <span className="heading-highlight text-[#22D3EE]">Digital Product</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="px-7 py-3.5 bg-[#A855F7] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#9333EA] transition-colors w-fit shadow-sm"
            >
              Start Your Journey →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_JOURNEY_STAGES.map((item) => (
              <div
                key={item.stage}
                className="group p-8 bg-[#120D24] border border-white/10 rounded-2xl hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#16243B] text-xs font-bold text-[#D96E1E] tracking-wider">
                      STAGE {item.stage}
                    </span>
                    <span className="h-px w-8 bg-[#22D3EE]/40" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2 items-start content-start min-h-[64px]">
                    {item.deliverables.map((deliverable) => (
                      <span
                        key={deliverable}
                        className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#0B0816] border border-white/10 text-[#9CA3AF]"
                      >
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL-TO-ACTION SECTION */}
      <section className="py-16 md:py-24 bg-[#120D24]">
        <div className="container">
          <div className="bg-[#0B0816] border border-white/10 rounded-3xl p-8 md:p-16 text-center shadow-sm">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              Let&apos;s Build The Future
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Turn Your Ideas Into{' '}
              <span className="heading-highlight text-[#A855F7]">Powerful Digital</span> Solutions.
            </h2>

            <p className="max-w-2xl mx-auto text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-10">
              Have an innovative idea or a business challenge to solve? Let&apos;s bring it to life with the right technologies, modern engineering, and scalable digital solutions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#A855F7] text-white text-sm font-semibold rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
              >
                Start a Project →
              </Link>

              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] text-white text-sm font-semibold border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                Hire Developers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TechnologyListing;
