import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  technologiesBySlug,
  techCategoriesById,
  slugByTechName,
} from '../../data/technologiesData';
import TechnologyListing from './TechnologyListing';
import TechnologyDetail from './TechnologyDetail';

const TechnologiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryTech = searchParams.get('tech');
  const queryCategory = searchParams.get('category');

  const [selectedSlug, setSelectedSlug] = useState(
    queryTech && technologiesBySlug[queryTech] ? queryTech : null
  );

  const activeSlug = queryTech && technologiesBySlug[queryTech] ? queryTech : selectedSlug;
  const selectedTechnology = activeSlug ? technologiesBySlug[activeSlug] : null;
  const selectedCategory =
    !selectedTechnology && queryCategory && techCategoriesById[queryCategory]
      ? techCategoriesById[queryCategory]
      : null;

  useEffect(() => {
    if (selectedTechnology || selectedCategory) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedTechnology, selectedCategory]);

  const handleSelectTechnology = (slug) => {
    if (!technologiesBySlug[slug]) return;
    setSelectedSlug(slug);
    setSearchParams({ tech: slug }, { replace: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToAll = () => {
    setSelectedSlug(null);
    setSearchParams({}, { replace: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (selectedTechnology) {
    return (
      <section className="w-full min-h-screen bg-[#050505] text-white py-14 md:py-20 px-6 md:px-10 overflow-x-hidden selection:bg-green-500 selection:text-black">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <TechnologyDetail
              key={selectedTechnology.slug}
              technology={selectedTechnology}
              onSelectTechnology={handleSelectTechnology}
              onBackToAll={handleBackToAll}
            />
          </AnimatePresence>
        </div>
      </section>
    );
  }

  if (selectedCategory) {
    return (
      <section className="w-full min-h-screen bg-[#050505] text-white py-14 md:py-20 px-6 md:px-10 overflow-x-hidden selection:bg-green-500 selection:text-black">
        <motion.div
          key={selectedCategory.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-white/10">
            <Link
              to="/technologies"
              onClick={handleBackToAll}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-300 hover:text-green-400 transition-colors duration-200"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Technologies</span>
            </Link>

            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              {selectedCategory.number} — {selectedCategory.label}
            </span>
          </div>

          {/* Category Heading & Description */}
          <div className="mb-12">
            <p className="text-green-500 font-mono text-[10px] tracking-[0.4em] uppercase mb-3">
              Category Stack
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
              {selectedCategory.title}
              <span className="text-green-500">.</span>
            </h1>
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed max-w-3xl">
              {selectedCategory.description}
            </p>
          </div>

          {/* Filtered Technologies in Selected Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedCategory.techs.map((techName) => {
              const slug = slugByTechName[techName];
              const tech = slug ? technologiesBySlug[slug] : null;
              if (!tech) return null;

              return (
                <div
                  key={tech.slug}
                  className="p-7 bg-[#0a0a0a] border border-white/10 rounded-sm hover:border-green-500/40 transition-colors duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h2 className="text-xl font-bold text-white">{tech.name}</h2>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-green-400">
                        {selectedCategory.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {tech.overview}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed mb-6">
                      <span className="text-gray-300 font-semibold">Applications: </span>
                      {tech.applications}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleSelectTechnology(tech.slug)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400 hover:text-green-300 transition-colors cursor-pointer"
                    >
                      <span>Explore {tech.name}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <TechnologyListing onSelectTechnology={handleSelectTechnology} />
    </AnimatePresence>
  );
};

export default TechnologiesPage;
