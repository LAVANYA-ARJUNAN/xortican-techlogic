import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomeHeroVideo from '../../assets/home/v_mp_.mp4';
import HomeHeroPoster from '../../assets/home/HomeHeroPoster.png';
import FrontendImg from '../../assets/course/Frontend.jpg';
import AppDevImg from '../../assets/course/App Development.jpg';
import AIImg from '../../assets/course/AI&ML.jpg';
import CloudImg from '../../assets/course/Cloud Computing .jpg';
import CloudInfraImg from '../../assets/course/Cloud.jpg';
import UIUXImg from '../../assets/course/UIUX.jpg';
import { technologyColumns, technologiesBySlug, slugByTechName } from '../../data/technologiesData';
import TechnologyDetail from './TechnologyDetail';

const TECH_DOMAINS = [
  {
    id: 1,
    category: 'Frontend',
    title: 'Frontend & Programming',
    description:
      'Modern client architectures and strongly typed languages for fast, accessible web experiences.',
    image: FrontendImg,
    techs: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Angular', 'Vue.js', 'TypeScript', 'Java', 'C#', 'C++'],
  },
  {
    id: 2,
    category: 'Backend',
    title: 'Backend & Frameworks',
    description:
      'High-concurrency APIs, microservices, and resilient server frameworks engineered for scale.',
    image: AppDevImg,
    techs: ['Python', 'PHP', 'Node.js', '.NET', 'Django', 'Laravel', 'Express.js', 'Ruby', 'Kotlin', 'Golang'],
  },
  {
    id: 3,
    category: 'Cloud & Data',
    title: 'Cloud, Database & BI',
    description:
      'Auto-scaling cloud infrastructure, relational and document databases, and executive analytics.',
    image: CloudImg,
    techs: ['MySQL', 'MongoDB', 'PostgreSQL', 'AWS', 'Microsoft Azure', 'Google Cloud', 'Power BI'],
  },
  {
    id: 4,
    category: 'Intelligence',
    title: 'AI & Machine Learning',
    description:
      'Custom machine learning pipelines, predictive analytics, and intelligent workflow automation.',
    image: AIImg,
    techs: ['Machine Learning', 'Python'],
  },
  {
    id: 5,
    category: 'DevOps',
    title: 'Version Control & CI/CD',
    description:
      'Streamlined release workflows, automated testing, and collaborative engineering.',
    image: CloudInfraImg,
    techs: ['Git', 'GitHub'],
  },
  {
    id: 6,
    category: 'Full Stack',
    title: 'End-to-End Platforms',
    description:
      'Unified MERN, cloud-native, and enterprise architectures tailored to your product roadmap.',
    image: UIUXImg,
    techs: ['React.js', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'],
  },
];

const STACK_WORKFLOW = [
  {
    number: '01',
    title: 'Frontend & Experience',
    description:
      'We craft responsive, accessible, and ultra-fast interfaces using modern component architectures and strict type safety.',
    details: ['React.js', 'TypeScript', 'Angular', 'Vue.js'],
  },
  {
    number: '02',
    title: 'Backend & API Core',
    description:
      'High-concurrency APIs, microservices, and resilient business logic engineered to handle enterprise-scale workloads.',
    details: ['Node.js', 'Python', 'Django', '.NET', 'Golang'],
  },
  {
    number: '03',
    title: 'Cloud & Data Infrastructure',
    description:
      'Auto-scaling cloud deployments and high-availability databases designed for security, speed, and zero-downtime delivery.',
    details: ['AWS', 'Azure', 'Google Cloud', 'PostgreSQL', 'MongoDB'],
  },
  {
    number: '04',
    title: 'Intelligence & Analytics',
    description:
      'Turning raw operational data into actionable insights and automated workflows through applied machine learning and BI.',
    details: ['Machine Learning', 'Power BI', 'Python', 'Git & GitHub'],
  },
];

const TECH_STATS = [
  { label: 'Core Technologies', value: '30+' },
  { label: 'System Uptime', value: '99.9%' },
  { label: 'Projects Delivered', value: '150+' },
  { label: 'Client Retention', value: '98%' },
];

const TechnologiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTech = searchParams.get('tech');

  const [selectedSlug, setSelectedSlug] = useState(
    queryTech && technologiesBySlug[queryTech] ? queryTech : null
  );
  const [showAll, setShowAll] = useState(false);

  const navigate = useNavigate();
  const stackSectionRef = useRef(null);

  const activeSlug = queryTech && technologiesBySlug[queryTech] ? queryTech : selectedSlug;

  useEffect(() => {
    if (queryTech && technologiesBySlug[queryTech]) {
      requestAnimationFrame(() => {
        stackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [queryTech]);

  const handleSelectTechnology = (slug) => {
    if (!technologiesBySlug[slug]) return;
    setSelectedSlug(slug);
    setSearchParams({ tech: slug }, { replace: false });
    requestAnimationFrame(() => {
      stackSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleBackToAll = () => {
    setSelectedSlug(null);
    setSearchParams({}, { replace: false });
  };

  const selectedTechnology = activeSlug ? technologiesBySlug[activeSlug] : null;
  const visibleDomains = showAll ? TECH_DOMAINS : TECH_DOMAINS.slice(0, 3);

  return (
    <div className="bg-[#050505] text-white w-full overflow-x-hidden selection:bg-green-500 selection:text-black">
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

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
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

          <h6 className="mt-8 text-gray-300 max-w-2xl leading-relaxed">
            Get experts in modern technologies. Explore the tools, languages, and frameworks we use to build powerful, scalable digital solutions.
          </h6>

          <div className="mt-12 flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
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

      {/* 2. INTERACTIVE TECH STACK / TECHNOLOGY DETAIL VIEW */}
      <section
        id="tech-stack"
        ref={stackSectionRef}
        className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <AnimatePresence mode="wait">
            {selectedTechnology ? (
              <motion.div
                key="detail-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start"
              >
                {/* Persistent Technologies Sidebar */}
                <aside className="w-full lg:w-[26%] lg:min-w-[260px] bg-[#0a0a0a] border border-white/10 rounded-sm p-6 md:p-8 shrink-0">
                  <div className="mb-6 pb-4 border-b border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-green-500 mb-2">
                      Technologies
                    </p>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Select any technology to view its architecture, use cases, and solutions.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {technologyColumns.map((column) => (
                      <div key={column.id}>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 mb-3">
                          {column.title}
                        </h3>
                        <ul className="space-y-1.5">
                          {column.items.map((tech) => {
                            const isActive = tech.slug === selectedTechnology.slug;
                            return (
                              <li key={tech.slug}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectTechnology(tech.slug)}
                                  className={`w-full text-left px-3 py-1.5 rounded-sm text-sm transition-colors duration-200 cursor-pointer flex items-center justify-between ${
                                    isActive
                                      ? 'bg-green-500/15 text-green-400 font-semibold border-l-2 border-green-500'
                                      : 'text-gray-400 hover:text-green-400 hover:bg-white/[0.02]'
                                  }`}
                                >
                                  <span>{tech.name}</span>
                                  {isActive && <span className="text-green-500 text-xs">●</span>}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </aside>

                {/* Reusable TechnologyDetail Content */}
                <div className="w-full lg:w-[74%]">
                  <TechnologyDetail
                    technology={selectedTechnology}
                    onSelectTechnology={handleSelectTechnology}
                    onBackToAll={handleBackToAll}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="listing-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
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
                              {domain.category}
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
                          </div>

                          <div className="flex flex-wrap gap-2 relative z-10">
                            {domain.techs.map((techName) => {
                              const slug = slugByTechName[techName];
                              return (
                                <button
                                  key={techName}
                                  type="button"
                                  onClick={() => slug && handleSelectTechnology(slug)}
                                  className="text-[11px] font-medium px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-gray-300 hover:border-green-500 hover:text-green-400 transition-colors cursor-pointer"
                                >
                                  {techName}
                                </button>
                              );
                            })}
                          </div>

                          <div className="absolute bottom-3 right-4 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
                            0{index + 1}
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. ARCHITECTURE TIMELINE (Modeled on Home ProcessSection) */}
      <section className="py-20 md:py-28 bg-[#050505] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
          <div className="mb-16 md:mb-24">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.5em] text-green-500 uppercase mb-4"
            >
              Tech Architecture
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="xl:text-4xl lg:text-5xl md:text-4xl text-3xl font-black uppercase tracking-tighter"
            >
              How We <span className="text-gray-500">Engineer</span> With Scale
            </motion.h3>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-linear-to-b from-green-500/50 via-gray-800 to-transparent" />

            {STACK_WORKFLOW.map((step, index) => (
              <div
                key={step.number}
                className={`flex flex-col md:flex-row items-center mb-20 md:mb-32 last:mb-0 ${
                  index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full md:w-1/2 px-4 md:px-12"
                >
                  <span className="text-6xl md:text-8xl font-black text-white/5 block mb-4">
                    {step.number}
                  </span>
                  <h4 className="text-2xl font-bold mb-4 text-green-400">{step.title}</h4>
                  <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                    {step.description}
                  </p>
                  <ul className="flex flex-wrap gap-3">
                    {step.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full text-gray-500"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <div className="hidden md:flex absolute left-[50%] -translate-x-1/2 w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)] z-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. IMPACT & CTA STEALTH CARD (Modeled on Home ImpactSection) */}
      <section className="relative py-16 md:py-24 bg-[#050505] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
          <div className="absolute inset-0 bg-green-500/5 blur-[160px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-4xl p-8 md:p-20 overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <div className="h-px w-8 bg-green-500/50" />
                  <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                    Stack Performance
                  </span>
                </motion.div>

                <h3 className="text-white text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter mb-8">
                  FUTURE-PROOF <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-100 to-gray-500">
                    ARCHITECTURE.
                  </span>
                </h3>

                <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-sm">
                  Our technology choices are built for extreme scale, ensuring your product remains fast, secure, and resilient.
                </p>

                <button
                  onClick={() => navigate('/contact')}
                  className="group cursor-pointer relative px-10 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10">Start a Project</span>
                  <div className="absolute inset-0 bg-green-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:gap-20">
                {TECH_STATS.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex flex-col group"
                  >
                    <h4 className="text-white text-5xl font-black mb-3 tabular-nums tracking-tighter group-hover:text-green-500 transition-all duration-500">
                      {stat.value}
                    </h4>
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-1 bg-green-500 rounded-full group-hover:w-4 transition-all duration-500" />
                      <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest group-hover:text-gray-400">
                        {stat.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TechnologiesPage;
