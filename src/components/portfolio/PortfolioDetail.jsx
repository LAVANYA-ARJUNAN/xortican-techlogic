import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Layers,
  Clock,
  Building2,
  Cpu,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

const PortfolioDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="bg-[#0a0a0a] min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs uppercase tracking-widest rounded-full mb-6">
          <span>Error 404 // Case Study Missing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          Case Study Not Found
        </h1>
        <p className="text-gray-400 max-w-md mb-8 text-sm sm:text-base">
          The requested project case study could not be located. Explore our full portfolio below.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-white text-black text-xs font-black uppercase tracking-wider rounded-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id)
    .sort((a, b) => (a.category === project.category ? -1 : b.category === project.category ? 1 : 0))
    .slice(0, 2);

  return (
    <article className="bg-[#050505] text-white min-h-screen">
      {/* Top Hero Section */}
      <section className="relative pt-14 pb-16 md:pt-20 md:pb-24 bg-[#0a0a0a] border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(34, 197, 94, 0.25) 1px, transparent 0)`,
            backgroundSize: '36px 36px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-500">
              <Link to="/portfolio" className="hover:text-green-400 transition-colors">
                Portfolio
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              <span className="text-green-400">{project.category}</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              <span className="text-gray-300 truncate max-w-[200px] sm:max-w-none">{project.title}</span>
            </nav>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-green-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>
          </div>

          {/* Title & Overview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest">
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                {project.year}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[10px] font-bold uppercase tracking-widest">
                <TrendingUp className="w-3 h-3" />
                {project.result}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.08] mb-6">
              {project.title}
            </h1>

            <p className="text-gray-300 text-base sm:text-xl leading-relaxed max-w-3xl">
              {project.overview}
            </p>
          </motion.div>

          {/* Metadata Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-[#0C0C0C] border border-white/10 rounded-sm">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                <Building2 className="w-3.5 h-3.5 text-green-500" />
                <span>Client</span>
              </div>
              <p className="text-sm font-bold text-white">{project.client}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                <Clock className="w-3.5 h-3.5 text-green-500" />
                <span>Timeline</span>
              </div>
              <p className="text-sm font-bold text-white">{project.duration}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                <Layers className="w-3.5 h-3.5 text-green-500" />
                <span>Scope</span>
              </div>
              <p className="text-sm font-bold text-white">{project.role}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1.5">
                <Cpu className="w-3.5 h-3.5 text-green-500" />
                <span>Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] uppercase tracking-wider border border-white/10 bg-white/5 px-2 py-0.5 rounded-full text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 relative rounded-sm overflow-hidden border border-white/10 aspect-[16/8] max-h-[520px] w-full bg-[#0C0C0C]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-12 border-b border-white/10 bg-[#070707]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-6 bg-[#0C0C0C] border border-white/10 rounded-sm text-center"
              >
                <p className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 mb-2">
                  {metric.value}
                </p>
                <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="p-8 md:p-10 bg-[#0C0C0C] border border-white/10 rounded-sm">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-green-500 block mb-3">
                01 // The Challenge
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tight mb-4">
                What Needed Solving
              </h2>
              <p className="text-gray-400 leading-relaxed text-base">{project.challenge}</p>
            </div>

            <div className="p-8 md:p-10 bg-[#0C0C0C] border border-green-500/20 rounded-sm">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-green-500 block mb-3">
                02 // Our Solution
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tight mb-4">
                How We Engineered It
              </h2>
              <p className="text-gray-300 leading-relaxed text-base">{project.solution}</p>
            </div>
          </div>

          {/* Key Deliverables */}
          <div className="mt-16">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-green-500 block mb-3">
              03 // Key Deliverables
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-8">
              Architecture & Feature Highlights
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-[#0C0C0C] border border-white/10 hover:border-green-500/40 transition-colors rounded-sm flex gap-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Showcase Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-16">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-green-500 block mb-3">
                04 // Visual Showcase
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-8">
                Inside The Build
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-black">
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <p className="p-4 text-xs font-mono text-gray-400 border-t border-white/10">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Case Studies + CTA */}
      <section className="py-16 md:py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-green-500 block mb-2">
                Continue Exploring
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                Related Case Studies
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="text-xs font-bold uppercase tracking-widest text-green-400 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <span>View All Works</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/portfolio/${rel.slug}`}
                className="group bg-[#0C0C0C] border border-white/10 hover:border-green-500/50 rounded-sm overflow-hidden flex flex-col sm:flex-row transition-all"
              >
                <div className="sm:w-2/5 aspect-[16/10] sm:aspect-auto overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-green-400">
                      {rel.category} • {rel.year}
                    </span>
                    <h3 className="text-lg font-black text-white mt-1 mb-2 group-hover:text-green-400 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2">{rel.description}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-green-400">
                    Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA Banner matching SolutionCTA */}
          <div className="p-8 md:p-14 bg-black border border-white/10 rounded-2xl text-center">
            <p className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
              Have a similar challenge?
            </p>
            <h3 className="text-2xl md:text-4xl font-black text-white uppercase mb-6">
              Let’s Build Your Next{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 italic">
                Success Story
              </span>
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto sm:px-6 md:px-10 cursor-pointer py-3.5 bg-green-500 text-black font-black uppercase tracking-tighter rounded-sm hover:bg-white transition-all hover:scale-105 duration-300"
              >
                Start a Project
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="w-full sm:w-auto cursor-pointer text-white font-bold flex items-center justify-center gap-2 group"
              >
                <span className="border-b border-white/20 group-hover:border-green-500 transition-colors">
                  Browse All Projects
                </span>
                <span className="text-green-500 group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default PortfolioDetail;
