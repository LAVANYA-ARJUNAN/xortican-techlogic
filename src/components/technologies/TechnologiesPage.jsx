import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  technologiesBySlug,
  techCategoriesById,
  slugByTechName,
} from '../../data/technologiesData';
import TechnologyListing from './TechnologyListing';
import TechnologyDetail from './TechnologyDetail';
import { HeroBackdrop, HeroEyebrow } from '../common/PageHero';
import { StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
      <section className="relative w-full min-h-screen bg-white text-[#667085] pt-6 pb-12 md:pt-8 md:pb-16 overflow-x-hidden">
        <HeroBackdrop />
        <div className="relative z-10 container">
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
      <section className="relative w-full min-h-screen bg-white text-[#667085] pt-8 pb-12 md:pt-10 md:pb-16 overflow-x-hidden">
        <HeroBackdrop />
        <div className="relative z-10 container">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E6ECF4]">
            <Link
              to="/technologies"
              onClick={handleBackToAll}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1D2945] hover:text-[#079BD0] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Technologies</span>
            </Link>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF4EC] border border-[#FF8738]/20 text-[#DF6719] text-xs font-semibold">
              {selectedCategory.number} — {selectedCategory.label}
            </span>
          </div>

          <div className="mb-12 max-w-3xl">
            <div className="mb-5">
              <HeroEyebrow>Category Stack</HeroEyebrow>
            </div>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.1] mb-4">
              {selectedCategory.title}
              <span className="text-[#079BD0]">.</span>
            </h1>
            <p className="text-[#5B667E] text-base md:text-[17px] leading-[1.68]">
              {selectedCategory.description}
            </p>
          </div>

          <StaggerGroup trigger="mount" staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedCategory.techs.map((techName) => {
              const slug = slugByTechName[techName];
              const tech = slug ? technologiesBySlug[slug] : null;
              if (!tech) return null;

              return (
                <StaggerItem key={tech.slug} direction="up" className="h-full">
                  <div className="p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <h2 className="text-xl font-bold text-[#202B45]">{tech.name}</h2>
                        <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-[11px] font-semibold">
                          {selectedCategory.label}
                        </span>
                      </div>
                      <p className="text-sm text-[#667085] leading-relaxed mb-4">
                        {tech.overview}
                      </p>
                      <p className="text-xs text-[#667085] leading-relaxed mb-6">
                        <span className="text-[#202B45] font-semibold">Applications: </span>
                        {tech.applications}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E8ECF3]">
                      <button
                        type="button"
                        onClick={() => handleSelectTechnology(tech.slug)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0894CC] hover:text-[#0679A8] transition-colors cursor-pointer"
                      >
                        <span>Explore {tech.name}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    );
  }

  return <TechnologyListing onSelectTechnology={handleSelectTechnology} />;
};

export default TechnologiesPage;
