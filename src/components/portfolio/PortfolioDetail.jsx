import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Layers,
  Clock,
  Building2,
  Cpu,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

const PortfolioDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="bg-white min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <span className="px-4 py-1.5 bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest rounded-full mb-6">
          Error 404 // Case Study Missing
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
          Case Study Not Found
        </h1>
        <p className="text-[#667085] max-w-md mb-8 text-sm sm:text-base">
          The requested project case study could not be located. Explore our full portfolio below.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#5279D9] hover:bg-[#3F66C5] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id)
    .sort((a, b) => (a.category === project.category ? -1 : b.category === project.category ? 1 : 0))
    .slice(0, 2);

  return (
    <article className="bg-white text-[#667085] min-h-screen">
      <section className="relative pt-14 pb-16 md:pt-20 md:pb-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085]">
              <Link to="/portfolio" className="hover:text-[#5279D9] transition-colors">
                Portfolio
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#667085]/50" />
              <span className="text-[#5279D9]">{project.category}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#667085]/50" />
              <span className="text-[#202B45] truncate max-w-[200px] sm:max-w-none">{project.title}</span>
            </nav>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5279D9] hover:text-[#3F66C5] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>
          </div>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3.5 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold">
                {project.category}
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white border border-[#E8ECF3] text-[#667085] text-xs font-semibold">
                {project.year}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#5279D9]/30 text-[#5279D9] text-xs font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                {project.result}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#202B45] tracking-tight leading-[1.1] mb-6">
              {project.title}
            </h1>

            <p className="text-[#667085] text-base sm:text-xl leading-relaxed max-w-3xl">
              {project.overview}
            </p>

            {project.liveUrl && (
              <div className="mt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5279D9] hover:bg-[#3F66C5] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-xs items-start">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#5279D9] shrink-0" />
                <span>Client</span>
              </div>
              <p className="text-sm font-bold text-[#202B45] leading-snug">{project.client}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#5279D9] shrink-0" />
                <span>Timeline</span>
              </div>
              <p className="text-sm font-bold text-[#202B45] leading-snug">{project.duration}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                <Layers className="w-3.5 h-3.5 text-[#5279D9] shrink-0" />
                <span>Scope</span>
              </div>
              <p className="text-sm font-bold text-[#202B45] leading-snug">{project.role}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#5279D9] shrink-0" />
                <span>Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-medium bg-[#F7F9FC] border border-[#E8ECF3] px-2.5 py-0.5 rounded-full text-[#202B45]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl overflow-hidden border border-[#E8ECF3] bg-white p-3 sm:p-4 shadow-sm">
            {project.liveUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#F7F9FC]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="aspect-[16/8] max-h-[520px] w-full overflow-hidden rounded-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-[#E8ECF3] bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-6 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl text-center"
              >
                <p className="text-3xl md:text-4xl font-extrabold text-[#5279D9] mb-2">
                  {metric.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#202B45]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-[#E8ECF3] bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="p-8 md:p-10 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl flex flex-col justify-start h-full">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-4">
                01 · The Challenge
              </span>
              <h2 className="text-2xl font-bold text-[#202B45] mb-4">What Needed Solving</h2>
              <p className="text-[#667085] leading-relaxed text-base">{project.challenge}</p>
            </div>

            <div className="p-8 md:p-10 bg-[#F7F9FC] border border-[#5279D9]/30 rounded-2xl flex flex-col justify-start h-full">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-4">
                02 · Our Solution
              </span>
              <h2 className="text-2xl font-bold text-[#202B45] mb-4">How We Engineered It</h2>
              <p className="text-[#202B45] leading-relaxed text-base">{project.solution}</p>
            </div>
          </div>

          <div className="mt-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-3">
              03 · Key Deliverables
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
              Architecture &amp; Feature Highlights
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {project.highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#5279D9]/40 transition-colors rounded-2xl flex items-start gap-4 h-full"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#5279D9] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-[#202B45] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {project.modules && project.modules.length > 0 && (
            <div className="mt-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-3">
                04 · Core System Modules
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
                Included Platform Modules
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {project.modules.map((mod) => (
                  <div
                    key={mod}
                    className="p-4 sm:p-5 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl flex items-center gap-3 h-full"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#5279D9] shrink-0" />
                    <span className="text-sm font-semibold text-[#202B45] leading-snug">
                      {mod}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.liveUrl && (
            <div className="mt-14 pt-8 border-t border-[#E8ECF3] flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-white text-[#202B45] text-xs font-semibold uppercase tracking-wider border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Portfolio</span>
              </Link>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {!project.liveUrl && project.gallery && project.gallery.length > 0 && (
            <div className="mt-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-3">
                04 · Visual Showcase
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
                Inside The Build
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-white">
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="p-4 text-xs font-medium text-[#667085] border-t border-[#E8ECF3]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {!project.liveUrl && (
        <section className="py-16 md:py-24 bg-[#F7F9FC]">
          <div className="container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5279D9] block mb-2">
                  Continue Exploring
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[#202B45]">
                  Related Case Studies
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="text-xs font-bold uppercase tracking-wider text-[#5279D9] hover:text-[#3F66C5] transition-colors inline-flex items-center gap-2"
              >
                <span>View All Works</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/portfolio/${rel.slug}`}
                  className="group bg-white border border-[#E8ECF3] hover:border-[#5279D9]/50 rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all shadow-xs"
                >
                  <div className="sm:w-2/5 aspect-[16/10] sm:aspect-auto overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5279D9]">
                        {rel.category} • {rel.year}
                      </span>
                      <h3 className="text-lg font-bold text-[#202B45] mt-1 mb-2 group-hover:text-[#5279D9] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#667085] line-clamp-2">{rel.description}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#5279D9]">
                      Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="p-8 md:p-14 bg-white border border-[#E8ECF3] rounded-3xl text-center shadow-sm">
              <p className="text-xs font-bold tracking-widest text-[#5279D9] uppercase mb-3">
                Have a similar challenge?
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-[#202B45] mb-6">
                Let’s Build Your Next{' '}
                <span className="text-[#5279D9]">Success Story</span>
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-sm"
                >
                  Start a Project →
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
                >
                  Browse All Projects
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default PortfolioDetail;
