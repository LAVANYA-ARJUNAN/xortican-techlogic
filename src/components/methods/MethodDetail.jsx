import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import PageHero from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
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
      <PageHero
        eyebrow={content.subtitle}
        titlePrefix={content.title.split(' ')[0]}
        titleAccent={content.title.split(' ').slice(1).join(' ')}
        description={content.description}
        primaryCta={{
          label: 'Explore Phases',
          icon: 'down',
          onClick: () =>
            document.getElementById('method-phases')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        secondaryCta={{
          label: 'Start a Project',
          to: '/contact',
        }}
        image={heroImage}
        imageAlt={content.title}
        visualBadge={{
          label: `${content.title} Framework`,
          tag: 'Delivery Method',
          icon: Compass,
        }}
      />

      {/* 2. OVERVIEW & WHEN WE USE IT */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal direction="left" className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Methodology Overview</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
              {content.overviewHeading}
            </h2>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              {content.overviewText}
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-5">
            <div className="p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0894CC]">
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
          </Reveal>
        </div>
      </section>

      {/* 3. CORE STAGES */}
      <section id="method-phases" className="scroll-mt-20 py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Process Stages</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                Key Phases of <span className="text-[#0894CC]">{content.title}</span>
              </h2>
            </Reveal>
          </div>

          <StaggerGroup
            staggerDelay={0.1}
            className={`grid grid-cols-1 md:grid-cols-2 ${
              content.steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6 items-stretch`}
          >
            {content.steps.map((step, idx) => (
              <StaggerItem
                key={step.num}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <div className="group p-7 lg:p-5 xl:p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:-translate-y-1.5 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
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
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. PRACTICAL OUTCOMES */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Team Value</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight">
                What This Approach <span className="text-[#0894CC]">Delivers</span>
              </h2>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-8">
            {content.outcomes.map((item, idx) => (
              <StaggerItem
                key={item.title}
                direction="up"
                className={`h-full ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="h-full p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#0894CC]/40 transition-colors">
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2.5 md:min-h-[3.25rem]">
                    {item.title}
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal direction="up" delay={0.1} className="pt-8 border-t border-[#E8ECF3] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <div className="md:col-span-2 lg:col-span-1 p-6 bg-white/70 border border-[#E8ECF3] rounded-2xl flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F28533] mb-1.5">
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
          </Reveal>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 md:py-24 bg-[#120D24]">
        <div className="container">
          <Reveal direction="scale" className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left shadow-sm">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Apply <span className="heading-highlight text-[#A855F7]">{content.title}</span> to Your Build
              </h2>
              <p className="text-[#9CA3AF] text-sm md:text-base mt-3 leading-relaxed">
                Partner with Xortican Techlogic to plan, design, and ship reliable digital software with structured transparency.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-[#0894CC] text-white text-sm font-semibold rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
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
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default MethodDetail;
