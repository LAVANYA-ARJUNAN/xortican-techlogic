import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { methodsContent } from '../../data/methodsData';
import MainHeroImg from '../../assets/strategy/main-hero.jpg';
import DesignHeroImg from '../../assets/strategy/design-hero.jpg';
import EngineeringHeroImg from '../../assets/strategy/engineering-hero.jpg';

const METHOD_IMAGES = {
  'design-thinking': DesignHeroImg,
  'lean-product-development': MainHeroImg,
  'agile-delivery': EngineeringHeroImg,
};

const MethodDetail = () => {
  const { methodSlug } = useParams();
  const navigate = useNavigate();
  const content = methodsContent[methodSlug];

  if (!content) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#120D24] text-white px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">
          Method &ldquo;{methodSlug}&rdquo; Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="px-6 py-2.5 bg-[#A855F7] text-white rounded-full text-sm font-semibold hover:bg-[#9333EA] cursor-pointer"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const heroImage = METHOD_IMAGES[methodSlug] || MainHeroImg;
  const siblingMethods = Object.entries(methodsContent).filter(([slug]) => slug !== methodSlug);

  return (
    <div className="bg-[#120D24] text-[#9CA3AF]">
      {/* 1. METHODOLOGY HERO */}
      <section className="relative bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10 overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>{content.subtitle}</span>
            </span>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight mb-6">
              {content.title.split(' ')[0]}{' '}
              <span className="heading-highlight text-[#A855F7]">
                {content.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>

            <p className="text-[#9CA3AF] max-w-xl leading-relaxed text-base md:text-lg mb-8">
              {content.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('method-phases')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-3.5 bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)] cursor-pointer"
              >
                Explore Phases ↓
              </button>
              <Link
                to="/contact"
                className="px-7 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors text-center"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={heroImage}
                alt={content.title}
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & WHEN WE USE IT */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Methodology Overview</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
              {content.overviewHeading}
            </h2>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              {content.overviewText}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 bg-[#120D24] border border-white/10 rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.04)] space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#A855F7]">
                Best Suited For
              </p>
              <ul className="space-y-3">
                {content.bestFor.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE STAGES */}
      <section id="method-phases" className="scroll-mt-20 py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Process Stages</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Key Phases of <span className="heading-highlight text-[#A855F7]">{content.title}</span>
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              content.steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6 items-stretch`}
          >
            {content.steps.map((step) => (
              <div
                key={step.num}
                className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold">
                      {step.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {step.label}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRACTICAL OUTCOMES */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Team Value</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What This Approach <span className="heading-highlight text-[#A855F7]">Delivers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-8">
            {content.outcomes.map((item) => (
              <div
                key={item.title}
                className="h-full p-7 bg-[#120D24] border border-white/10 rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
              >
                <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <div className="p-6 bg-white/70 border border-white/10 rounded-2xl flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#22D3EE] mb-1.5">
                Explore Other Methods
              </span>
              <p className="text-sm font-semibold text-white">
                Compare how we scope, validate, and deliver projects across methodologies.
              </p>
            </div>

            {siblingMethods.map(([slug, item]) => (
              <Link
                key={slug}
                to={`/methods/${slug}`}
                className="group p-6 rounded-2xl bg-[#120D24] border border-white/10 hover:border-[#A855F7]/50 hover:shadow-[0_10px_28px_rgba(168,85,247,0.1)] transition-all flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A855F7] block mb-1">
                    {item.subtitle}
                  </span>
                  <span className="text-base font-bold text-white group-hover:text-[#A855F7] transition-colors block truncate">
                    {item.title}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center shrink-0 group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 md:py-24 bg-[#120D24]">
        <div className="container">
          <div className="bg-[#0B0816] border border-white/10 rounded-3xl p-8 md:p-14 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left shadow-sm">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Apply <span className="heading-highlight text-[#A855F7]">{content.title}</span> to Your Build
              </h2>
              <p className="text-[#9CA3AF] text-sm md:text-base mt-3 leading-relaxed">
                Partner with Xortican Techlogic to plan, design, and ship reliable digital software with structured transparency.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-[#A855F7] text-white text-sm font-semibold rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
              >
                Discuss Your Project →
              </Link>
              <Link
                to="/services"
                className="px-7 py-3.5 bg-[#120D24] text-white text-sm font-semibold border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MethodDetail;
