import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/portfolioData';

const HomePortfolioSection = () => {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10 overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              Featured Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Recent <span className="heading-highlight text-[#5279D9]">Projects</span> Delivered
            </h2>
          </div>

          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors w-fit shrink-0"
          >
            <span>View All Projects</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.12)] transition-all duration-300 flex flex-col"
            >
              <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-[#0B0816]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-[#5279D9] text-[10px] font-bold uppercase tracking-wider">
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
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#5279D9] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-3 mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#5279D9]">{project.result}</span>
                  {project.demoPath ? (
                    <Link
                      to={project.demoPath}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold hover:bg-[#5279D9] hover:text-white transition-colors shrink-0"
                    >
                      <span>Live Demo</span>
                      <span>→</span>
                    </Link>
                  ) : (
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-white text-xs font-semibold hover:text-[#5279D9] transition-colors"
                    >
                      <span>Case Study</span>
                      <span>→</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePortfolioSection;
