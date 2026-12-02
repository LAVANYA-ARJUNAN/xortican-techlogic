import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, TrendingUp, ShieldCheck, Blocks, Code2, Sparkles } from 'lucide-react';
import HomeHeroVideo from '../../assets/home/v_mp_.mp4';
import HomeHeroPoster from '../../assets/home/HomeHeroPoster.png';
import FrontendImg from '../../assets/course/Frontend.jpg';
import AppDevImg from '../../assets/course/App Development.jpg';
import AIImg from '../../assets/course/AI&ML.jpg';
import CloudImg from '../../assets/course/Cloud Computing .jpg';
import CloudInfraImg from '../../assets/course/Cloud.jpg';
import UIUXImg from '../../assets/course/UIUX.jpg';
import ResponsiveImg from '../../assets/course/Responsive.jpg';
import StrategyHeroImg from '../../assets/strategy/main-hero.jpg';
import WebAppDevImg from '../../assets/technologies/web-app-dev.jpg';
import EnterpriseSoftwareImg from '../../assets/technologies/enterprise-software.jpg';
import ApiBackendImg from '../../assets/technologies/api-backend.jpg';
import CloudAppsImg from '../../assets/technologies/cloud-apps.jpg';
import DataDrivenImg from '../../assets/technologies/data-driven.jpg';
import AiPoweredImg from '../../assets/technologies/ai-powered.jpg';
import { slugByTechName, techCategoriesById } from '../../data/technologiesData';

const CATEGORY_IMAGES = {
  frontend: FrontendImg,
  programming: StrategyHeroImg,
  backend: AppDevImg,
  frameworks: UIUXImg,
  database: CloudInfraImg,
  cloud: CloudImg,
  'ai-ml': AIImg,
  devops: HomeHeroPoster,
  'data-analytics': ResponsiveImg,
};

const TECH_DOMAINS = Object.values(techCategoriesById).map((cat) => ({
  ...cat,
  image: CATEGORY_IMAGES[cat.id] || FrontendImg,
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
    featured: true,
    tag: 'Low-Latency Execution',
  },
  {
    number: '02',
    title: 'Scalability',
    description:
      'Architectures designed to grow effortlessly from initial launch to millions of concurrent requests.',
    icon: TrendingUp,
    spanClass: 'md:col-span-1 lg:col-span-1',
    featured: false,
  },
  {
    number: '03',
    title: 'Security & Reliability',
    description:
      'Zero-trust practices, encrypted data pipelines, and automated testing built into every layer of the stack.',
    icon: ShieldCheck,
    spanClass: 'md:col-span-1 lg:col-span-1',
    featured: false,
  },
  {
    number: '04',
    title: 'Flexibility',
    description:
      'Modular, API-first systems that adapt quickly to new integrations, markets, and evolving business models.',
    icon: Blocks,
    spanClass: 'md:col-span-1 lg:col-span-1',
    featured: false,
  },
  {
    number: '05',
    title: 'Maintainability',
    description:
      'Clean, strongly typed, and well-documented codebases that keep long-term engineering velocity high.',
    icon: Code2,
    spanClass: 'md:col-span-1 lg:col-span-1',
    featured: false,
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
  const visibleDomains = showAll ? TECH_DOMAINS : TECH_DOMAINS.slice(0, 3);

  return (
    <motion.div
      key="listing-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-[#050505] text-white w-full overflow-x-hidden"
    >
      {/* 1. HERO SECTION (Modeled on HomeHero) */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={HomeHeroPoster}
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
          <source src={HomeHeroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute z-10 w-full h-full bg-black/65 backdrop-blur-[2px]"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Modern Tech Stack
          </div>

          <h1 className="lg:text-6xl font-black text-white lg:leading-[1.1] uppercase">
            BUILDING WITH <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
              MODERN
            </span>{' '}
            TECHNOLOGIES
          </h1>

          <h6 className="mt-8 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Get experts in modern technologies. Explore the tools, languages, and frameworks we use to build powerful, scalable digital solutions.
          </h6>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            <a
              href="#tech-stack"
              className="px-8 py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105 text-center"
            >
              Explore Technologies
            </a>

            <Link
              to="/contact"
              className="group relative px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden text-center"
            >
              <span className="relative z-10">Hire Developers</span>
              <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
              <span className="absolute cursor-pointer inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Hire Developers
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TECH STACK GRID (Modeled on Home DynamicServiceHero) */}
      <section id="tech-stack" className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16 md:mb-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
            >
              What We Use
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl"
            >
              Our{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                Tech Stack
              </span>
            </motion.h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visibleDomains.map((domain, index) => (
                <motion.div
                  key={domain.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 40 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                  className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.25)] transition-all duration-500 flex flex-col min-h-[460px]"
                >
                  <div className="relative w-full h-48 overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img
                      src={domain.image}
                      alt={domain.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/60 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                        {domain.label}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex-1 p-7 flex flex-col justify-between bg-linear-to-t from-[#0a0a0a] to-[#0C0C0C]">
                    <div>
                      <h3 className="text-xl font-black text-white mb-2.5 group-hover:text-green-400 transition-colors duration-300">
                        {domain.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-5">
                        {domain.description}
                      </p>

                      <div className="flex flex-wrap gap-2 relative z-10 mb-6">
                        {domain.techs.map((techName) => {
                          const slug = slugByTechName[techName];
                          return (
                            <button
                              key={techName}
                              type="button"
                              onClick={() => slug && onSelectTechnology(slug)}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-300 hover:border-green-500 hover:text-green-400 transition-colors cursor-pointer"
                            >
                              {techName}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 relative z-10">
                      <Link
                        to={`/technologies?category=${domain.id}`}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-green-400 transition-colors duration-200"
                      >
                        <span>View Details</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    <div className="absolute bottom-3 right-4 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
                      {domain.number}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {!showAll && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mt-16 flex justify-center"
            >
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300 flex items-center gap-3 cursor-pointer"
              >
                View All Technologies
                <span className="text-xl">↓</span>
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* 3. TECHNOLOGIES BY INDUSTRY */}
      <section className="py-20 md:py-28 bg-[#030303] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
              >
                Domain Expertise
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter"
              >
                Technologies by{' '}
                <span className="text-gray-500">Industry</span>
              </motion.h2>
            </div>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              Tailored software stacks designed around the regulatory, performance, and operational demands of your sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((item, index) => (
              <motion.div
                key={item.industry}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="p-8 bg-[#0a0a0a] border border-white/10 rounded-sm hover:border-green-500/40 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.industry}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-3">
                    Applied Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.applications.map((techName) => {
                      const slug = slugByTechName[techName];
                      return (
                        <button
                          key={techName}
                          type="button"
                          onClick={() => slug && onSelectTechnology(slug)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-300 hover:border-green-500 hover:text-green-400 transition-colors cursor-pointer"
                        >
                          {techName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY CAPABILITIES */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
            >
              What We Build
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter"
            >
              Technology{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                Capabilities
              </span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_CAPABILITIES.map((cap, index) => (
              <motion.div
                key={cap.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="group bg-[#0a0a0a] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/40 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-44 overflow-hidden">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-black/25 to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-sm bg-black/70 border border-green-500/30 text-xs font-mono font-bold text-green-400 tracking-widest">
                      {cap.code}
                    </span>
                  </div>

                  <div className="p-8">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR TECHNOLOGY APPROACH (Bento Grid) */}
      <section className="py-20 md:py-28 bg-[#050505] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16 md:mb-20 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.4em] text-[#00C875] uppercase mb-4"
            >
              ENGINEERING PRINCIPLES
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter"
            >
              OUR TECHNOLOGY{' '}
              <span className="text-[#00C875]">APPROACH</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_APPROACH.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <motion.div
                  key={principle.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`group relative overflow-hidden rounded-xl border border-[#252525] bg-[#101010] hover:bg-[#141414] hover:border-[#00C875] hover:-translate-y-1 transition-all duration-300 p-8 md:p-9 flex flex-col justify-between ${principle.spanClass} ${
                    principle.featured
                      ? 'bg-linear-to-br from-[#131313] via-[#101010] to-[#0a140f] min-h-[260px]'
                      : principle.wide
                      ? 'bg-linear-to-r from-[#101010] via-[#111111] to-[#0b130f]'
                      : 'min-h-[240px]'
                  }`}
                >
                  {/* Subtle Abstract Grid Accent for Featured / Wide Cards */}
                  {(principle.featured || principle.wide) && (
                    <div
                      className="absolute inset-0 opacity-[0.04] pointer-events-none"
                      style={{
                        backgroundImage:
                          'radial-gradient(#00C875 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                      }}
                    />
                  )}

                  {/* Top Row: Icon + Number */}
                  <div className="relative z-10 flex items-start justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-[#00C875]/10 border border-[#00C875]/25 flex items-center justify-center text-[#00C875] group-hover:scale-110 group-hover:bg-[#00C875]/15 transition-all duration-300">
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      {principle.tag && (
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#00C875] px-2.5 py-1 rounded-full border border-[#00C875]/25 bg-[#00C875]/5">
                          {principle.tag}
                        </span>
                      )}
                    </div>

                    <span className="text-4xl md:text-5xl font-black tracking-tighter text-white/[0.06] group-hover:text-[#00C875]/20 transition-colors duration-300 select-none">
                      {principle.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    className={`relative z-10 ${
                      principle.wide
                        ? 'lg:flex lg:items-end lg:justify-between lg:gap-10'
                        : ''
                    }`}
                  >
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2.5 group-hover:text-[#00C875] transition-colors duration-300">
                        {principle.title}
                      </h3>
                      <p
                        className={`text-sm md:text-[15px] text-[#A1A1AA] leading-relaxed ${
                          principle.wide ? 'max-w-2xl' : ''
                        }`}
                      >
                        {principle.description}
                      </p>
                    </div>

                    {principle.wide && (
                      <div className="mt-5 lg:mt-0 shrink-0 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00C875]">
                        <span className="w-2 h-2 rounded-full bg-[#00C875]" />
                        <span>Continuous Evolution</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FROM IDEA TO DIGITAL PRODUCT */}
      <section className="py-20 md:py-28 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
              >
                Delivery Lifecycle
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter"
              >
                From Idea to{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                  Digital Product
                </span>
              </motion.h2>
            </div>
            <Link
              to="/contact"
              className="px-7 py-3.5 bg-green-500 text-black text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-green-400 transition-colors w-fit"
            >
              Start Your Journey →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_JOURNEY_STAGES.map((item, index) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="group p-8 bg-[#0a0a0a] border border-white/10 rounded-sm hover:border-green-500/40 transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono font-bold text-green-500 tracking-widest">
                      STAGE {item.stage}
                    </span>
                    <span className="h-px w-8 bg-white/10 group-hover:bg-green-500/50 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {item.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-white/5 text-gray-300"
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL-TO-ACTION SECTION */}
      <section className="relative w-full py-24 md:py-32 bg-black border-t border-white/5 overflow-hidden">
        {/* Subtle Dot Grid & Ambient Green Glow */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-green-500/10 blur-[140px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 text-[11px] font-bold uppercase tracking-[0.35em]">
              LET&apos;S BUILD THE FUTURE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[1.08] mb-6">
            TURN YOUR IDEAS INTO{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
              POWERFUL DIGITAL
            </span>{' '}
            SOLUTIONS.
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed mb-12">
            Have an innovative idea or a business challenge to solve? Let&apos;s bring it to life with the right technologies, modern engineering, and scalable digital solutions. Our team is ready to help you build what&apos;s next.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-green-500 text-black text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-green-400 hover:scale-[1.03] transition-all duration-300 shadow-[0_0_25px_rgba(34,197,94,0.25)]"
            >
              Start a Project →
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white text-xs font-bold uppercase tracking-[0.2em] border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300"
            >
              Hire Developers →
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default TechnologyListing;
