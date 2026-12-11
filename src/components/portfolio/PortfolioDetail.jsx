import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Clock,
  Building2,
  Cpu,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { EditorialHeroShell, HeroBreadcrumbs } from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
      <div className="bg-[#120D24] min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <span className="px-4 py-1.5 bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest rounded-full mb-6">
          Error 404 // Case Study Missing
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
          Case Study Not Found
        </h1>
        <p className="text-[#9CA3AF] max-w-md mb-8 text-sm sm:text-base">
          The requested project case study could not be located. Explore our full portfolio below.
        </p>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors"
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
      <EditorialHeroShell compact>
        <HeroBreadcrumbs
          items={[
            { label: 'Portfolio', to: '/portfolio' },
            { label: project.category, accent: true },
            { label: project.title },
          ]}
          rightSlot={
            <Link
              to="/portfolio#portfolio-work"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#079BD0] hover:text-[#0582B0] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>
          }
        />

        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="px-3.5 py-1 rounded-full bg-[#FFF4EC] border border-[#FF8738]/20 text-[#DF6719] text-xs font-semibold">
              {project.category}
            </span>
            <span className="px-3.5 py-1 rounded-full bg-white border border-[#E6ECF4] text-[#5B667E] text-xs font-semibold">
              {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF4EC] border border-[#FF8738]/25 text-[#DF6719] text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              {project.result}
            </span>
          </div>

          <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.1] mb-5">
            {project.title}
          </h1>

          <p className="text-[#5B667E] text-base sm:text-[18px] leading-[1.68] max-w-3xl">
            {project.overview}
          </p>

          {project.demoPath && (
            <div className="mt-7">
              <Link
                to={project.demoPath}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#079BD0] hover:bg-[#0582B0] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-[0_12px_24px_-8px_rgba(7,155,208,0.45)]"
              >
                <span>Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-7 bg-[#FAFBFD] border border-[#E6ECF4] rounded-2xl items-start">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B667E] mb-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#079BD0]" />
              <span>Client</span>
            </div>
            <p className="text-sm font-bold text-[#1D2945] leading-snug">{project.client}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B667E] mb-1.5">
              <Clock className="w-3.5 h-3.5 text-[#079BD0]" />
              <span>Timeline</span>
            </div>
            <p className="text-sm font-bold text-[#1D2945] leading-snug">{project.duration}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B667E] mb-1.5">
              <Layers className="w-3.5 h-3.5 text-[#079BD0]" />
              <span>Scope</span>
            </div>
            <p className="text-sm font-bold text-[#1D2945] leading-snug">{project.role}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B667E] mb-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#079BD0]" />
              <span>Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-medium bg-white border border-[#E6ECF4] px-2.5 py-0.5 rounded-full text-[#1D2945]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[24px] overflow-hidden border border-[#DCE5F0] bg-white p-2.5 sm:p-3.5 shadow-[0_24px_60px_-20px_rgba(29,41,69,0.12)]">
            {project.demoPath ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-[#0B0816]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
      </EditorialHeroShell>

      <section className="py-12 border-b border-white/10 bg-[#120D24]">
        <div className="container">
          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <StaggerItem key={metric.label} direction="scale">
                <div className="p-6 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl text-center">
                  <p className="font-heading text-3xl md:text-4xl font-bold text-[#0894CC] mb-2">
                    {metric.value}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#202B45]">
                    {metric.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-[#E8ECF3] bg-white overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal direction="left" className="p-8 md:p-10 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-xs font-bold uppercase tracking-wider text-[#F28533] mb-4">
                01 · The Challenge
              </span>
              <h2 className="text-2xl font-bold text-[#202B45] mb-4">What Needed Solving</h2>
              <p className="text-[#667085] leading-relaxed text-base">{project.challenge}</p>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="p-8 md:p-10 bg-[#F7F9FC] border border-[#0894CC]/30 rounded-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-xs font-bold uppercase tracking-wider text-[#F28533] mb-4">
                02 · Our Solution
              </span>
              <h2 className="text-2xl font-bold text-[#202B45] mb-4">How We Engineered It</h2>
              <p className="text-[#202B45] leading-relaxed text-base">{project.solution}</p>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal direction="down">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF3E8] text-xs font-bold uppercase tracking-wider text-[#F28533] mb-3">
                03 · Key Deliverables
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
                Architecture &amp; Feature Highlights
              </h2>
            </Reveal>

            <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {project.highlights.map((item) => (
                <StaggerItem key={item.title} direction="up" className="h-full">
                  <div className="p-6 bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#0894CC]/40 transition-colors rounded-2xl flex gap-4 h-full">
                    <CheckCircle2 className="w-5 h-5 text-[#0894CC] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-bold text-[#202B45] mb-1.5">{item.title}</h3>
                      <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {project.modules && project.modules.length > 0 && (
            <div className="mt-16">
              <Reveal direction="down">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-xs font-bold uppercase tracking-wider text-[#5279D9] mb-3">
                  04 · Core System Modules
                </span>
              </Reveal>
              <Reveal direction="up" delay={0.08}>
                <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
                  Included Platform Modules
                </h2>
              </Reveal>

              <StaggerGroup staggerDelay={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {project.modules.map((mod) => (
                  <StaggerItem key={mod} direction="scale" className="h-full">
                    <div className="p-4 sm:p-5 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl flex items-center gap-3 h-full">
                      <CheckCircle2 className="w-4 h-4 text-[#5279D9] shrink-0" />
                      <span className="text-sm font-semibold text-[#202B45] leading-snug">
                        {mod}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}

          {project.demoPath && (
            <Reveal direction="up" className="mt-14 pt-8 border-t border-[#E8ECF3] flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                to="/portfolio#portfolio-work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#120D24] text-white text-xs font-semibold uppercase tracking-wider border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Projects</span>
              </Link>

              <Link
                to={project.demoPath}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                <span>Open Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          )}

          {!project.demoPath && project.gallery && project.gallery.length > 0 && (
            <div className="mt-16">
              <Reveal direction="down">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF3E8] text-xs font-bold uppercase tracking-wider text-[#F28533] mb-3">
                  04 · Visual Showcase
                </span>
              </Reveal>
              <Reveal direction="up" delay={0.08}>
                <h2 className="text-2xl md:text-3xl font-bold text-[#202B45] mb-8">
                  Inside The Build
                </h2>
              </Reveal>

              <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.map((item, idx) => (
                  <StaggerItem key={idx} direction="scale">
                    <div className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl overflow-hidden">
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
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
        </div>
      </section>

      {!project.demoPath && (
        <section className="py-16 md:py-24 bg-[#0B0816]">
          <div className="container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A855F7] block mb-2">
                  Continue Exploring
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Related Case Studies
                </h2>
              </div>
              <Link
                to="/portfolio#portfolio-work"
                className="text-xs font-bold uppercase tracking-wider text-[#A855F7] hover:text-[#9333EA] transition-colors inline-flex items-center gap-2"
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
                  className="group bg-[#120D24] border border-white/10 hover:border-[#A855F7]/50 rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all shadow-xs"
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
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A855F7]">
                        {rel.category} • {rel.year}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1 mb-2 group-hover:text-[#A855F7] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#9CA3AF] line-clamp-2">{rel.description}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#A855F7]">
                      Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="p-8 md:p-14 bg-[#120D24] border border-white/10 rounded-3xl text-center shadow-sm">
              <p className="text-xs font-bold tracking-widest text-[#A855F7] uppercase mb-3">
                Have a similar challenge?
              </p>
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-6">
                Let’s Build Your Next{' '}
                <span className="heading-highlight text-[#A855F7]">Success Story</span>
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-sm"
                >
                  Start a Project →
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/portfolio#portfolio-work')}
                  className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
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
