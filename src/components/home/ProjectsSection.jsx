import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Reveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

const FEATURED_PROJECTS = PROJECTS.slice(0, 3);

const ProjectsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Our Projects</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-tight leading-[1.18] mb-4">
              Turning Ideas Into{' '}
              <span className="heading-highlight text-[#A855F7]">Reality</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              Explore selected projects that demonstrate our approach to solving real-world challenges through technology.
            </p>
          </Reveal>
        </div>

        {/* Featured Projects Grid */}
        <StaggerGrid staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_PROJECTS.map((project) => (
            <StaggerItem key={project.id} direction="up" className="h-full">
              <article className="group h-full glass-card rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:-translate-y-1.5 hover:border-[#A855F7]/60 hover:shadow-[0_18px_42px_rgba(168,85,247,0.25)] transition-all duration-300 flex flex-col justify-between">
              <div>
                {/* Project Image */}
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="block relative aspect-[16/10] bg-[#0B0816] overflow-hidden border-b border-white/10"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#120D24]/95 backdrop-blur-xs border border-white/10 text-[#22D3EE] text-[11px] font-bold">
                    {project.category}
                  </span>
                </Link>

                {/* Project Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#A855F7] transition-colors">
                    <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#0B0816] border border-white/10 text-[#9CA3AF] text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-7 py-4 border-t border-white/10 bg-[#0B0816]/50">
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A855F7] hover:text-[#9333EA] transition-colors"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* View All Projects Button */}
        <Reveal direction="scale" delay={0.15} className="mt-12 flex justify-center">
          <Link
            to="/portfolio#portfolio-work"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-gradient text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
