import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const FeaturedLiveProject = () => {
  const project = PROJECTS.find((p) => p.slug === 'institute-crm-erp-admin-panel');

  if (!project) return null;

  return (
    <section
      id="featured-live-project"
      className="py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10"
    >
      <div className="container">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533] animate-pulse" />
              Featured Live Project
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Institute CRM &amp; ERP{' '}
              <span className="text-[#0894CC]">Admin Panel</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="mt-4 text-[#667085] text-sm sm:text-base leading-relaxed">
              Explore our latest production web platform in action — built for centralized academic, student, staff, and institutional management.
            </p>
          </Reveal>
        </div>

        <Reveal direction="scale" className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Preview, Metrics & Modules */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="space-y-5">
                <Link
                  to={project.demoPath}
                  className="group block bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(82,121,217,0.1)] hover:border-[#5279D9]/50 transition-all duration-300"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#120D24]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 bg-[#120D24] border border-white/10 rounded-2xl text-center flex flex-col justify-center"
                    >
                      <p className="font-heading text-lg sm:text-2xl font-bold text-[#5279D9] leading-tight">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-white">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Modules Summary */}
              {project.modules && project.modules.length > 0 && (
                <div className="p-5 sm:p-6 bg-white border border-[#E8ECF3] rounded-2xl flex-1 flex flex-col justify-center">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#202B45] mb-3.5">
                    Core Platform Modules
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2.5">
                    {project.modules.map((mod) => (
                      <div key={mod} className="flex items-start gap-2 text-xs font-medium text-[#667085] leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5279D9] shrink-0 mt-0.5" />
                        <span>{mod}</span>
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
                  <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-semibold">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-white text-xs font-semibold">
                    {project.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-[#9CA3AF] text-xs font-semibold">
                    {project.client}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed mb-6">
                  {project.description}
                </p>

              {/* Project Feature Highlights (Aligned 2x2 Grid) */}
                <StaggerGroup staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 items-stretch">
                  {project.highlights.slice(0, 4).map((item) => (
                    <StaggerItem key={item.title} direction="up" className="h-full">
                      <div className="p-4 sm:p-5 bg-white border border-[#E8ECF3] rounded-xl flex items-start gap-3 h-full hover:border-[#5279D9]/40 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-[#5279D9] shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-[#202B45] leading-snug mb-1.5 sm:min-h-[2.5rem] lg:min-h-[3.75rem] xl:min-h-[2.5rem]">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#667085] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                {/* Tech Stack */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white mr-1">
                    Tech Stack:
                  </span>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium bg-[#120D24] border border-white/10 px-3 py-1 rounded-full text-[#9CA3AF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-5 border-t border-white/10">
                <Link
                  to={project.demoPath}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white font-semibold text-sm rounded-full transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
                >
                  <span>Live Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
                >
                  <span>View Project Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedLiveProject;
