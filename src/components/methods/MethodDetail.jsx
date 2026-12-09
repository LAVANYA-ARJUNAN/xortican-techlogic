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
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white text-[#202B45] px-6 text-center">
        <h1 className="text-2xl font-bold mb-4">
          Method &ldquo;{methodSlug}&rdquo; Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="px-6 py-2.5 bg-[#0894CC] text-white rounded-full text-sm font-semibold hover:bg-[#0679A8] cursor-pointer"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const heroImage = METHOD_IMAGES[methodSlug] || MainHeroImg;
  const siblingMethods = Object.entries(methodsContent).filter(([slug]) => slug !== methodSlug);

  return (
    <div className="bg-white text-[#667085]">
      {/* 1. METHODOLOGY HERO */}
      <section className="relative bg-white pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-[#E8ECF3] overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>{content.subtitle}</span>
            </span>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight mb-6">
              {content.title.split(' ')[0]}{' '}
              <span className="text-[#0894CC]">
                {content.title.split(' ').slice(1).join(' ')}
              </span>
            </h1>

            <p className="text-[#667085] max-w-xl leading-relaxed text-base md:text-lg mb-8">
              {content.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('method-phases')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] cursor-pointer"
              >
                Explore Phases ↓
              </button>
              <Link
                to="/contact"
                className="px-7 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors text-center"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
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
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Methodology Overview</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight mb-5">
              {content.overviewHeading}
            </h2>
            <p className="text-[#667085] text-base md:text-lg leading-relaxed">
              {content.overviewText}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0894CC]">
                Best Suited For
              </p>
              <ul className="space-y-3">
                {content.bestFor.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[#202B45]">
                    <CheckCircle2 className="w-4 h-4 text-[#0894CC] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE STAGES */}
      <section id="method-phases" className="scroll-mt-20 py-16 md:py-24 bg-white border-b border-[#E8ECF3]">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Process Stages</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
              Key Phases of <span className="text-[#0894CC]">{content.title}</span>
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
                className="group p-7 lg:p-5 xl:p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold">
                      {step.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors">
                    {step.label}
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRACTICAL OUTCOMES */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Team Value</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight">
              What This Approach <span className="text-[#0894CC]">Delivers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-8">
            {content.outcomes.map((item, idx) => (
              <div
                key={item.title}
                className={`h-full p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2.5 md:min-h-[3.25rem]">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#E8ECF3] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <div className="md:col-span-2 lg:col-span-1 p-6 bg-white/70 border border-[#E8ECF3] rounded-2xl flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F28533] mb-1.5">
                Explore Other Methods
              </span>
              <p className="text-sm font-semibold text-[#202B45]">
                Compare how we scope, validate, and deliver projects across methodologies.
              </p>
            </div>

            {siblingMethods.map(([slug, item]) => (
              <Link
                key={slug}
                to={`/methods/${slug}`}
                className="group p-6 rounded-2xl bg-white border border-[#E8ECF3] hover:border-[#0894CC]/50 hover:shadow-[0_10px_28px_rgba(8,148,204,0.1)] transition-all flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0894CC] block mb-1">
                    {item.subtitle}
                  </span>
                  <span className="text-base font-bold text-[#202B45] group-hover:text-[#0894CC] transition-colors block truncate">
                    {item.title}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0 group-hover:bg-[#0894CC] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left shadow-sm">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-[#202B45] tracking-tight">
                Apply <span className="text-[#0894CC]">{content.title}</span> to Your Build
              </h2>
              <p className="text-[#667085] text-sm md:text-base mt-3 leading-relaxed">
                Partner with Xortican Techlogic to plan, design, and ship reliable digital software with structured transparency.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-[#0894CC] text-white text-sm font-semibold rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Discuss Your Project →
              </Link>
              <Link
                to="/services"
                className="px-7 py-3.5 bg-white text-[#202B45] text-sm font-semibold border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors"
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
