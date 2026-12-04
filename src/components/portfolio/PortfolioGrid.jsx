import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PROJECTS, PORTFOLIO_FILTERS as FILTERS } from '../../data/portfolioData';

const PortfolioGrid = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="portfolio-work" className="py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        <div className="mb-12 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Selected Works
          </span>
          <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
            Projects That <span className="text-[#5279D9]">Define</span> Us
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                setShowAll(false);
              }}
              className={`px-5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#5279D9] text-white border-[#5279D9]'
                  : 'bg-white text-[#667085] border-[#E8ECF3] hover:border-[#5279D9]/40 hover:text-[#5279D9]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                if (project.liveUrl) {
                  window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
                } else {
                  navigate(`/portfolio/${project.slug}`);
                }
              }}
              className="group bg-white border border-[#E8ECF3] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.12)] transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-[#F7F9FC]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/95 border border-[#E8ECF3] text-[#5279D9] text-[10px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/95 border border-[#E8ECF3] text-[#667085] text-[10px] font-bold">
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="flex-1 p-7 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-xl font-bold text-[#202B45] mb-2.5 group-hover:text-[#5279D9] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed line-clamp-3 mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium bg-[#F7F9FC] border border-[#E8ECF3] px-2.5 py-0.5 rounded-full text-[#667085]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-[#E8ECF3] flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#5279D9]">{project.result}</span>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold hover:bg-[#5279D9] hover:text-white transition-colors shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={`/portfolio/${project.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[#202B45] text-xs font-semibold hover:text-[#5279D9] transition-colors"
                      >
                        <span>Case Study</span>
                        <span>→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!showAll && filtered.length > 6 && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Load More Projects</span>
              <span>↓</span>
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#667085] text-sm">
            No projects in this category yet.
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioGrid;
