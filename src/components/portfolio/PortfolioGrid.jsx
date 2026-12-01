import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FILTERS = ['All', 'Web App', 'Mobile', 'AI & Data', 'UI/UX', 'Cloud'];

const PROJECTS = [
  {
    id: 1,
    title: 'NexaTrade Platform',
    category: 'Web App',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    description:
      'A high-frequency trading dashboard with real-time data visualization, automated alerts, and AI-powered market insights.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop',
    result: '3× faster order execution',
    year: '2026',
  },
  {
    id: 2,
    title: 'HealthSync Mobile',
    category: 'Mobile',
    tech: ['React Native', 'Firebase', 'ML Kit'],
    description:
      'A cross-platform health & wellness app integrating wearable data, AI diagnostics, and personalized care plans.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop',
    result: '500K+ active users',
    year: '2026',
  },
  {
    id: 3,
    title: 'Luminary Brand OS',
    category: 'UI/UX',
    tech: ['Figma', 'Design System', 'Storybook'],
    description:
      'A complete brand operating system for a Series-B SaaS startup — from design language to full component library.',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format&fit=crop',
    result: '40% faster product delivery',
    year: '2025',
  },
  {
    id: 4,
    title: 'VaultAI Document Intelligence',
    category: 'AI & Data',
    tech: ['Python', 'LangChain', 'GPT-4', 'FastAPI'],
    description:
      'An enterprise-grade AI platform that extracts, classifies, and summarizes legal and financial documents at scale.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=1200&auto=format&fit=crop',
    result: '90% reduction in manual review',
    year: '2026',
  },
  {
    id: 5,
    title: 'CloudShield Infrastructure',
    category: 'Cloud',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Datadog'],
    description:
      'Zero-downtime cloud migration and auto-scaling architecture for a fintech processing 50M+ transactions monthly.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop',
    result: '99.99% uptime achieved',
    year: '2025',
  },
  {
    id: 6,
    title: 'EduVerse Learning Platform',
    category: 'Web App',
    tech: ['Next.js', 'GraphQL', 'Stripe', 'AWS'],
    description:
      'A scalable e-learning ecosystem with live classes, AI-powered progress tracking, and gamified learning paths.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop',
    result: '10× student engagement',
    year: '2025',
  },
  {
    id: 7,
    title: 'RetailPulse Analytics',
    category: 'AI & Data',
    tech: ['Python', 'Tableau', 'BigQuery', 'dbt'],
    description:
      'A predictive analytics engine for retail chains that forecasts demand, optimizes inventory, and surfaces hidden revenue.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    result: '28% inventory cost reduction',
    year: '2026',
  },
  {
    id: 8,
    title: 'Stria Design System',
    category: 'UI/UX',
    tech: ['Figma', 'React', 'CSS Variables', 'Zeroheight'],
    description:
      'An atomic design system built for a Fortune-500 enterprise, unifying 12 product teams under one visual language.',
    image: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?q=80&w=1200&auto=format&fit=crop',
    result: '60% UI consistency improvement',
    year: '2025',
  },
  {
    id: 9,
    title: 'FleetTrack Mobile',
    category: 'Mobile',
    tech: ['Flutter', 'Google Maps SDK', 'Firebase'],
    description:
      'Real-time fleet management app for logistics operators with driver analytics, route optimization, and live alerts.',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop',
    result: '22% fuel cost savings',
    year: '2026',
  },
];

const PortfolioGrid = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="portfolio-work" className="py-16 md:py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">

        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
          >
            Selected Works
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-black text-white uppercase tracking-tight"
          >
            Projects That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              Define
            </span>{' '}
            Us
          </motion.h1>
        </div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => { setActiveFilter(filter); setShowAll(false); }}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-widest rounded-sm border transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-green-500 text-black border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]'
                  : 'bg-transparent text-gray-400 border-white/10 hover:border-green-500/50 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] transition-all duration-500 flex flex-col h-[480px] cursor-pointer"
              >
                {/* Image */}
                <div className="relative w-full h-1/2 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-black/50 backdrop-blur-md text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                      {project.year}
                    </span>
                  </div>

                  {/* Result Overlay on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                      <span className="text-green-400 text-xs font-bold uppercase tracking-widest">
                        {project.result}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative h-1/2 p-8 flex flex-col justify-between bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C]">
                  <div>
                    <h3 className="text-xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] uppercase tracking-widest border border-white/10 px-2 py-0.5 rounded-full text-gray-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider hover:text-green-400 transition-colors">
                      View Case Study
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </div>

                  {/* Decorative Number */}
                  <div className="absolute bottom-4 right-4 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {!showAll && filtered.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-16 flex justify-center"
          >
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300 flex items-center gap-3"
            >
              Load More Projects
              <span className="text-xl">↓</span>
            </button>
          </motion.div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-24 text-gray-600 text-sm uppercase tracking-widest">
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioGrid;
