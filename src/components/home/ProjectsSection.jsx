import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

const FEATURED_PROJECTS = PROJECTS.slice(0, 3);

const ProjectsSection = () => {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white border-b border-[#E6EAF2]">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            Our Projects
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#172033] tracking-tight leading-[1.18] mb-4">
            Turning Ideas Into Reality
          </h2>
          <p className="text-[#687386] text-base md:text-lg leading-relaxed">
            Explore selected projects that demonstrate our approach to solving real-world challenges through technology.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E6EAF2] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(23,32,51,0.03)] hover:-translate-y-1 hover:border-[#4263EB]/40 hover:shadow-[0_18px_36px_-12px_rgba(66,99,235,0.14)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Project Image */}
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="block relative aspect-[16/10] bg-[#F5F7FC] overflow-hidden border-b border-[#E6EAF2]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E6EAF2] text-[#172033] text-[11px] font-semibold">
                    {project.category}
                  </span>
                </Link>

                {/* Project Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#172033] mb-2.5 group-hover:text-[#4263EB] transition-colors">
                    <Link to={`/portfolio/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="text-[#687386] text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#F5F7FC] border border-[#E6EAF2] text-[#687386] text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-7 py-4 border-t border-[#E6EAF2] bg-[#F5F7FC]/40">
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4263EB] hover:text-[#3451C6] transition-colors"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4263EB] text-white font-semibold text-sm hover:bg-[#3451C6] transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(66,99,235,0.4)]"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
