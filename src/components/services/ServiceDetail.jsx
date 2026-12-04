import { useParams, useNavigate } from 'react-router-dom';
import { subServicesContent } from '../../data/servicesData';
import ServicesHeroImg from '../../assets/strategy/services-hero.jpg';

const ServiceDetail = () => {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const content = subServicesContent[serviceSlug];

  if (!content) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-white text-[#202B45] px-6">
        <div className="text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
            404
          </span>
          <h1 className="text-3xl font-bold text-[#202B45]">Service Not Found</h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-7 py-3 bg-[#0894CC] text-white rounded-full text-sm font-semibold hover:bg-[#0679A8] transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-[#667085]">
      {/* 1. HERO SECTION */}
      <section className="relative bg-white pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20 border-b border-[#E8ECF3] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E6F5FB] opacity-75 pointer-events-none"
        />

        <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] font-bold uppercase tracking-widest text-xs mb-6">
              {content.subtitle}
            </span>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight mb-6">
              {content.title.split(' ')[0]}{' '}
              <span className="text-[#0894CC]">{content.title.split(' ').slice(1).join(' ')}</span>
            </h1>

            <p className="text-[#667085] max-w-xl leading-relaxed text-base md:text-lg mb-8">
              {content.description}
            </p>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] cursor-pointer"
            >
              Start a Project →
            </button>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={ServicesHeroImg}
                alt={content.title}
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BENTO-STYLE CONTENT SECTION */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Overview */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#202B45] mb-6 leading-tight">
              Crafting Digital <span className="text-[#0894CC]">Excellence.</span>
            </h2>
            <p className="text-[#667085] leading-relaxed mb-8 text-base">
              {content.details}
            </p>
            <div className="p-6 border border-[#E8ECF3] bg-white rounded-2xl shadow-xs">
              <p className="text-xs text-[#667085] font-bold uppercase tracking-widest mb-2">
                Primary Stack
              </p>
              <p className="text-lg font-bold text-[#0894CC]">{content.primaryStack}</p>
            </div>
          </div>

          {/* Right Side: Capabilities Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {content.features?.map((feature, index) => (
              <div
                key={index}
                className="group p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold mb-5">
                    0{index + 1}
                  </span>
                  <h5 className="text-lg font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                    {feature.name}
                  </h5>
                  <p className="text-[#667085] text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE PHILOSOPHY & PILLARS */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                {content.philosophy?.tag || 'Core Philosophy'}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
                {content.philosophy?.title}{' '}
                <span className="text-[#0894CC]">{content.philosophy?.titleStroke}</span>
              </h2>
            </div>
            <p className="text-[#667085] max-w-xs text-sm border-l-2 border-[#E8ECF3] pl-6 leading-relaxed">
              {content.philosophy?.sidebar}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {content.pillars?.map((pillar, index) => (
              <div
                key={index}
                className="group p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300"
              >
                <span className="inline-block px-3.5 py-1 bg-[#FFF3E8] text-xs text-[#F28533] font-semibold uppercase mb-5 rounded-full">
                  {pillar.tag}
                </span>
                <h4 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-[#667085] text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-16 bg-[#F7F9FC]">
        <div className="container">
          <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-14 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left shadow-sm">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#202B45] tracking-tight">
                Ready to <span className="text-[#0894CC]">Build?</span>
              </h2>
              <p className="text-[#667085] text-sm md:text-base mt-2">
                Let&apos;s discuss how our {content.title.toLowerCase()} team can accelerate your roadmap.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="cursor-pointer px-8 py-3.5 bg-[#0894CC] text-white text-sm font-semibold rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] shrink-0"
            >
              Start Project →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
