import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

const FEATURED_PROJECTS = PROJECTS.slice(0, 3);

const ProjectsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
      <div className="container">
        {/* Section Header */}
        <SectionHeading
          eyebrow="OUR PROJECTS"
          titlePrefix="Turning Ideas Into"
          titleHighlight="Reality"
          description="Explore selected projects that demonstrate our approach to solving real-world challenges through technology."
          align="center"
          className="mb-14 md:mb-16"
        />

        {/* Featured Projects Grid */}
        <StaggerGroup staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6 xl:gap-8 items-stretch">
          {FEATURED_PROJECTS.map((project) => (
            <StaggerItem key={project.id} direction="up" as="article" className="h-full">
              <div className="group bg-white border border-[#E8ECF3] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_16px_38px_rgba(8,148,204,0.14)] transition-all duration-300 flex flex-col h-full">
                <div className="flex-1 flex flex-col">
                  {/* Project Image */}
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="block relative aspect-[16/10] bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3] shrink-0"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E8ECF3] text-[#F28533] text-[11px] font-bold">
                      {project.category}
                    </span>
                  </Link>

                  {/* Project Content */}
                  <div className="p-6 lg:p-5 xl:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-[clamp(1.2rem,1.08rem+0.35vw,1.4rem)] font-semibold text-[#1D2945] leading-snug mb-2.5 md:min-h-[3.5rem] line-clamp-2 group-hover:text-[#0894CC] transition-colors">
                        <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                      </h3>

                      <p className="text-[#667085] text-sm leading-relaxed mb-5 line-clamp-3 md:min-h-[4.25rem]">
                        {project.description}
                      </p>
                    </div>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap items-start content-start gap-2 md:min-h-[3.75rem] lg:min-h-[5.75rem] xl:min-h-[4rem]">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[#F7F9FC] border border-[#E8ECF3] text-[#667085] text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 lg:px-5 xl:px-7 py-4 border-t border-[#E8ECF3] bg-[#F7F9FC]/50">
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0894CC] hover:text-[#0679A8] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* View All Projects Button */}
        <Reveal direction="scale" delay={0.14} className="mt-12 flex justify-center">
          <Link
            to="/portfolio#portfolio-work"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0894CC] text-white font-semibold text-sm hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
