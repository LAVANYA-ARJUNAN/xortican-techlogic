import { Link } from 'react-router-dom';
import { ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

const FeaturedLiveProject = () => {
  const project = PROJECTS.find((p) => p.slug === 'institute-crm-erp-admin-panel');

  if (!project) return null;

  return (
    <section
      id="featured-live-project"
      className="py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]"
    >
      <div className="container">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#5279D9] animate-pulse" />
            Featured Live Project
          </span>
          <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
            Institute CRM &amp; ERP{' '}
            <span className="text-[#5279D9]">Admin Panel</span>
          </h2>
          <p className="mt-4 text-[#667085] text-sm sm:text-base leading-relaxed">
            Explore our latest production web platform in action — built for centralized academic, student, staff, and institutional management.
          </p>
        </div>

        <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Preview, Metrics & Modules */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white border border-[#E8ECF3] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(82,121,217,0.1)] hover:border-[#5279D9]/50 transition-all duration-300"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-white">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </a>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 bg-white border border-[#E8ECF3] rounded-2xl text-center flex flex-col justify-center"
                    >
                      <p className="text-lg sm:text-2xl font-extrabold text-[#5279D9] leading-tight">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#202B45]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Modules Summary */}
              {project.modules && project.modules.length > 0 && (
                <div className="p-5 bg-white border border-[#E8ECF3] rounded-2xl">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#202B45] mb-3">
                    Core Platform Modules
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {project.modules.map((mod) => (
                      <div key={mod} className="flex items-center gap-2 text-xs font-medium text-[#667085]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5279D9] shrink-0" />
                        <span className="truncate">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Project Details & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E8ECF3] text-[#202B45] text-xs font-semibold">
                    {project.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E8ECF3] text-[#667085] text-xs font-semibold">
                    {project.client}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#202B45] mb-3">
                  {project.title}
                </h3>

                <p className="text-[#667085] text-sm sm:text-base leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Project Feature Highlights (Aligned 2x2 Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 items-stretch">
                  {project.highlights.slice(0, 4).map((item) => (
                    <div
                      key={item.title}
                      className="p-4 sm:p-5 bg-white border border-[#E8ECF3] rounded-xl flex items-start gap-3 h-full"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5279D9] shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-[#202B45] leading-snug mb-1.5 sm:min-h-[2.5rem]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#667085] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#202B45] mr-1">
                    Tech Stack:
                  </span>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium bg-white border border-[#E8ECF3] px-3 py-1 rounded-full text-[#667085]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-5 border-t border-[#E8ECF3]">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white font-semibold text-sm rounded-full transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
                >
                  <span>View Project Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedLiveProject;
