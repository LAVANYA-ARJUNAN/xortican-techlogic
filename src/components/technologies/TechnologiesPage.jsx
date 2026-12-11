import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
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

  const activeSlug = queryTech && technologiesBySlug[queryTech] ? queryTech : null;
  const selectedTechnology = activeSlug ? technologiesBySlug[activeSlug] : null;
  const selectedCategory =
    !selectedTechnology && queryCategory && techCategoriesById[queryCategory]
      ? techCategoriesById[queryCategory]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeSlug, queryCategory]);

  const handleSelectTechnology = (slug) => {
    if (!technologiesBySlug[slug]) return;
    setSearchParams({ tech: slug }, { replace: false });
  };

  const handleBackToAll = () => {
    setSearchParams({}, { replace: false });
  };

  if (selectedTechnology) {
    return (
      <section className="w-full min-h-screen bg-[#120D24] text-[#9CA3AF] pt-4 pb-12 md:pt-6 md:pb-16 overflow-x-hidden">
        <div className="container">
          <TechnologyDetail
            key={selectedTechnology.slug}
            technology={selectedTechnology}
            onSelectTechnology={handleSelectTechnology}
            onBackToAll={handleBackToAll}
          />
        </div>
      </section>
    );
  }

  if (selectedCategory) {
    return (
      <section className="w-full min-h-screen bg-[#120D24] text-[#9CA3AF] pt-4 pb-12 md:pt-6 md:pb-16 overflow-x-hidden">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-white/10">
            <Link
              to="/technologies"
              onClick={handleBackToAll}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#A855F7] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Technologies</span>
            </Link>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-semibold">
              {selectedCategory.number} — {selectedCategory.label}
            </span>
          </div>

          <div className="mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              Category Stack
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
              {selectedCategory.title}
              <span className="heading-highlight text-[#A855F7]">.</span>
            </h1>
            <p className="text-[#9CA3AF] text-base lg:text-lg leading-relaxed max-w-3xl">
              {selectedCategory.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedCategory.techs.map((techName) => {
              const slug = slugByTechName[techName];
              const tech = slug ? technologiesBySlug[slug] : null;
              if (!tech) return null;

              return (
                <div
                  key={tech.slug}
                  className="p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h2 className="text-xl font-bold text-white">{tech.name}</h2>
                      <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-[11px] font-semibold">
                        {selectedCategory.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed mb-4">
                      {tech.overview}
                    </p>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed mb-6">
                      <span className="text-white font-semibold">Applications: </span>
                      {tech.applications}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleSelectTechnology(tech.slug)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#A855F7] hover:text-[#9333EA] transition-colors cursor-pointer"
                    >
                      <span>Explore {tech.name}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return <TechnologyListing onSelectTechnology={handleSelectTechnology} />;
};

export default TechnologiesPage;
