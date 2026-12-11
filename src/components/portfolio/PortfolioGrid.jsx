import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, PORTFOLIO_FILTERS as FILTERS } from '../../data/portfolioData';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

const PortfolioGrid = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleFilterClick = (filter) => {
    setHasInteracted(true);
    setActiveFilter(filter);
  };

  const gridProjects = PROJECTS.filter((p) => p.slug !== 'institute-crm-erp-admin-panel').slice(0, 6);

  const visible =
    activeFilter === 'All'
      ? gridProjects
      : gridProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio-work" className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] overflow-hidden border-b border-white/10">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Works"
          titlePrefix="Projects That Define"
          titleHighlight="Our Craft"
          align="center"
          className="mb-12"
        />

        {/* Filter Bar */}
        <Reveal direction="up" delay={0.12} className="flex flex-wrap justify-center gap-2.5 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterClick(filter)}
              className={`px-5 py-2 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#A855F7] text-white border-[#A855F7] shadow-sm'
                  : 'bg-[#120D24] text-[#9CA3AF] border-white/10 hover:border-[#A855F7]/40 hover:text-[#A855F7]'
              }`}
            >
              {filter}
            </button>
          ))}
        </Reveal>

        {/* Projects Grid */}
        <StaggerGroup
          key={activeFilter}
          trigger={hasInteracted ? 'mount' : 'view'}
          staggerDelay={0.09}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          {visible.map((project) => (
            <StaggerItem key={project.id} direction="up" className="h-full">
              <div className="group bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col h-full">
              <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-[#0B0816]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-[#22D3EE] text-[10px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-[#9CA3AF] text-[10px] font-bold">
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="flex-1 p-7 flex flex-col justify-between bg-[#120D24]">
                <div>
                  <h3 className="text-xl font-bold text-white leading-snug mb-2.5 group-hover:text-[#A855F7] transition-colors md:min-h-[3.5rem] line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-3 md:min-h-[4.25rem] mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-start content-start gap-1.5 mb-5 md:min-h-[3.75rem] xl:min-h-[2rem]">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium bg-[#0B0816] border border-white/10 px-2.5 py-0.5 rounded-full text-[#9CA3AF]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 min-h-[2.75rem]">
                    <span className="text-xs font-semibold text-[#22D3EE]">{project.result}</span>
                    {project.demoPath ? (
                      <Link
                        to={project.demoPath}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2D1B4E] text-[#A855F7] text-xs font-semibold hover:bg-[#A855F7] hover:text-white transition-colors shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-white text-xs font-semibold hover:text-[#A855F7] transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {visible.length === 0 && (
          <div className="text-center py-16 text-[#9CA3AF] text-sm">
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioGrid;
