import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { slugByTechName } from '../../data/technologiesData';

const TechnologyDetail = ({ technology, onSelectTechnology, onBackToAll }) => {
  if (!technology) return null;

  return (
    <motion.div
      key={technology.slug}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
        <button
          type="button"
          onClick={onBackToAll}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-300 hover:text-green-400 transition-colors duration-200 cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>Back to All Technologies</span>
        </button>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          {technology.category}
        </span>
      </div>

      {/* 1. Technology Name & 2. Category */}
      <div className="mb-10">
        <p className="text-green-500 font-mono text-[10px] tracking-[0.4em] uppercase mb-3">
          {technology.category}
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
          {technology.name}
          <span className="text-green-500">.</span>
        </h2>

        {/* 3. Overview */}
        <p className="text-gray-300 text-base lg:text-lg leading-relaxed max-w-3xl">
          {technology.overview}
        </p>
      </div>

      {/* 4. Key Features & 5. Applications / 6. What We Build / 7. Benefits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Key Features */}
        <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-sm">
          <h3 className="text-xs font-black uppercase tracking-[0.25em] text-green-400 mb-5">
            Key Features
          </h3>
          <ul className="space-y-3.5">
            {technology.keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Applications & What We Build */}
        <div className="space-y-6">
          <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.25em] text-green-400 mb-3">
              Applications
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {technology.applications}
            </p>
          </div>

          <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.25em] text-green-400 mb-3">
              What We Build
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {technology.whatWeBuild}
            </p>
          </div>
        </div>
      </div>

      {/* 7. Benefits */}
      <div className="p-6 md:p-8 bg-[#0a0a0a] border border-white/10 rounded-sm mb-12">
        <h3 className="text-xs font-black uppercase tracking-[0.25em] text-green-400 mb-3">
          Business & Engineering Benefits
        </h3>
        <p className="text-sm md:text-base text-gray-300 leading-relaxed">
          {technology.benefits}
        </p>
      </div>

      {/* 8. Related Technologies & CTA */}
      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.25em] text-gray-500 mb-4">
            Related Technologies
          </h3>
          <div className="flex flex-wrap gap-3">
            {technology.related.map((relatedName) => {
              const relatedSlug = slugByTechName[relatedName];
              return (
                <button
                  key={relatedName}
                  type="button"
                  onClick={() => relatedSlug && onSelectTechnology(relatedSlug)}
                  className="px-4 py-2 text-xs font-semibold text-gray-200 bg-[#0d0d0d] border border-white/10 rounded-sm hover:border-green-500 hover:text-green-400 transition-colors duration-200 cursor-pointer"
                >
                  {relatedName} →
                </button>
              );
            })}
          </div>
        </div>

        <Link
          to="/contact"
          className="px-7 py-3.5 bg-green-500 text-black text-xs font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-green-400 transition-colors duration-200 text-center shrink-0"
        >
          Build With {technology.name}
        </Link>
      </div>
    </motion.div>
  );
};

export default TechnologyDetail;
