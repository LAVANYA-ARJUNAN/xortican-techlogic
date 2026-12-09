import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { subServicesContent } from '../../data/servicesData';
import { SERVICE_PAGE_META } from '../../data/servicePageMeta';
import ServicesHeroImg from '../../assets/strategy/services-hero.jpg';
import MainHeroImg from '../../assets/strategy/main-hero.jpg';
import SolutionsHeroImg from '../../assets/strategy/solutions-hero.jpg';
import DesignHeroImg from '../../assets/strategy/design-hero.jpg';
import AiDataHeroImg from '../../assets/strategy/ai-data-hero.jpg';
import FrontendImg from '../../assets/course/Frontend.jpg';
import UiuxImg from '../../assets/course/UIUX.jpg';
import AppDevImg from '../../assets/course/App Development.jpg';
import CloudComputingImg from '../../assets/course/Cloud Computing .jpg';
import CloudImg from '../../assets/course/Cloud.jpg';
import ResponsiveImg from '../../assets/course/Responsive.jpg';
import AiMlImg from '../../assets/course/AI&ML.jpg';
import WebAppDevImg from '../../assets/technologies/web-app-dev.jpg';
import EnterpriseSoftwareImg from '../../assets/technologies/enterprise-software.jpg';
import CloudAppsImg from '../../assets/technologies/cloud-apps.jpg';
import ApiBackendImg from '../../assets/technologies/api-backend.jpg';
import DataDrivenImg from '../../assets/technologies/data-driven.jpg';
import AiPoweredImg from '../../assets/technologies/ai-powered.jpg';

const HERO_IMAGE_MAP = {
  servicesHero: ServicesHeroImg,
  mainHero: MainHeroImg,
  solutionsHero: SolutionsHeroImg,
  designHero: DesignHeroImg,
  aiDataHero: AiDataHeroImg,
  frontend: FrontendImg,
  uiux: UiuxImg,
  appDev: AppDevImg,
  cloudComputing: CloudComputingImg,
  cloud: CloudImg,
  responsive: ResponsiveImg,
  aiMl: AiMlImg,
  webAppDev: WebAppDevImg,
  enterpriseSoftware: EnterpriseSoftwareImg,
  cloudApps: CloudAppsImg,
  apiBackend: ApiBackendImg,
  dataDriven: DataDrivenImg,
  aiPowered: AiPoweredImg,
};

const DEFAULT_WORKFLOW = [
  {
    step: '01',
    title: 'Scope & Discovery',
    detail: 'Clarify functional goals, user roles, and technical priorities before sprint planning.',
  },
  {
    step: '02',
    title: 'Design & Architecture',
    detail: 'Define clean UI flows, component structure, and database or API schemas.',
  },
  {
    step: '03',
    title: 'Build & QA Testing',
    detail: 'Develop modular code and verify responsiveness across desktop, tablet, and mobile.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    detail: 'Deploy smoothly to production with documentation and ongoing technical support.',
  },
];

const ServiceDetail = () => {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const content = subServicesContent[serviceSlug];
  const meta = SERVICE_PAGE_META[serviceSlug] || {};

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
            onClick={() => navigate('/services')}
            className="px-7 py-3 bg-[#0894CC] text-white rounded-full text-sm font-semibold hover:bg-[#0679A8] transition-colors cursor-pointer"
          >
            Back to Services
          </button>
        </div>
      </div>
    );
  }

  const heroImage = HERO_IMAGE_MAP[meta.imageKey] || ServicesHeroImg;
  const highlights = meta.highlights || [];
  const idealFor = meta.idealFor || [];
  const deliverables = meta.deliverables || [];
  const workflowSteps = meta.workflow || DEFAULT_WORKFLOW;
  const relatedServices = (meta.related || [])
    .map((slug) => ({ slug, item: subServicesContent[slug] }))
    .filter((entry) => entry.item);

  return (
    <div className="bg-white min-h-screen text-[#667085]">
      {/* 1. SERVICE HERO */}
      <section className="relative bg-white pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-[#E8ECF3] overflow-hidden">
        <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] font-bold uppercase tracking-widest text-xs mb-5">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>{content.subtitle}</span>
            </span>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.14] tracking-tight mb-5">
              {content.title.split(' ')[0]}{' '}
              <span className="text-[#0894CC]">{content.title.split(' ').slice(1).join(' ')}</span>
            </h1>

            <p className="text-[#667085] max-w-xl leading-relaxed text-base md:text-lg mb-6">
              {content.description}
            </p>

            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-7">
                {highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7F9FC] border border-[#E8ECF3] text-xs font-medium text-[#202B45]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0894CC] shrink-0" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-7 xl:px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] cursor-pointer whitespace-nowrap"
              >
                Request Consultation →
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('service-overview')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-7 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors cursor-pointer whitespace-nowrap"
              >
                See What&apos;s Included ↓
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={heroImage}
                alt={`${content.title} at Xortican Technologies`}
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT XORTICAN DELIVERS & KEY CAPABILITIES */}
      <section id="service-overview" className="scroll-mt-20 py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Side: Detailed Service Explanation */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                  <span>What We Deliver</span>
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#202B45] leading-tight">
                  {meta.overviewTitle || 'Solutions Built for'}{' '}
                  <span className="text-[#0894CC]">{meta.overviewAccent || content.title}</span>
                </h2>
              </div>

              <div className="space-y-4 text-[#667085] leading-relaxed text-sm sm:text-base text-justify">
                <p>{content.details}</p>
                {meta.businessValue && <p>{meta.businessValue}</p>}
              </div>
            </div>

            {/* Right Side: 4 Core Service Modules */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 xl:gap-6 items-stretch">
              {content.features?.map((feature, index) => (
                <div
                  key={feature.name}
                  className="group h-full p-6 xl:p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold mb-5">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-3 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                      {feature.name}
                    </h3>
                    <p className="text-[#667085] text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Aligned Summary Row: Primary Stack (5 cols) + Ideal For (7 cols) */}
          <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div
              className={`${
                idealFor.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
              } p-7 sm:p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] flex flex-col justify-start`}
            >
              <p className="text-xs text-[#667085] font-bold uppercase tracking-widest mb-4">
                Primary Stack &amp; Tooling
              </p>
              <div className="flex flex-wrap gap-2.5">
                {(content.primaryStack || '')
                  .split(/\s*•\s*/)
                  .filter(Boolean)
                  .map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-[#E6F5FB] border border-[#0894CC]/20 text-xs sm:text-sm font-semibold text-[#0894CC]"
                    >
                      {tool}
                    </span>
                  ))}
              </div>
            </div>

            {idealFor.length > 0 && (
              <div className="lg:col-span-7 p-7 sm:p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] flex flex-col justify-start">
                <p className="text-xs text-[#F28533] font-bold uppercase tracking-widest mb-4">
                  Ideal For
                </p>
                <ul className="space-y-3">
                  {idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#202B45] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0894CC] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE XORTICAN & STRATEGIC PILLARS */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>{content.philosophy?.tag || 'Core Philosophy'}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
                {content.philosophy?.title}{' '}
                <span className="text-[#0894CC]">{content.philosophy?.titleStroke}</span>
              </h2>
            </div>
            <p className="text-[#667085] max-w-md text-sm md:text-base lg:border-l-2 lg:border-[#E8ECF3] lg:pl-6 leading-relaxed">
              {content.philosophy?.sidebar}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {content.pillars?.map((pillar, index) => (
              <div
                key={pillar.title}
                className={`group p-7 lg:p-6 xl:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col h-full ${
                  index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5 min-h-[1.75rem]">
                  <span className="inline-block px-3 xl:px-3.5 py-1 bg-[#FFF3E8] text-[11px] xl:text-xs text-[#F28533] font-semibold uppercase rounded-full whitespace-nowrap shrink-0">
                    {pillar.tag}
                  </span>
                  <span className="text-xs font-bold text-[#0894CC] shrink-0">0{index + 1}</span>
                </div>
                <h3 className="text-xl lg:text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] lg:min-h-[3.25rem] xl:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DELIVERY PROCESS, DELIVERABLES & RELATED SERVICES */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>How We Work</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                How Xortican Delivers{' '}
                <span className="text-[#0894CC]">{content.title}</span>
              </h2>
            </div>
            <p className="text-[#667085] text-sm md:text-base max-w-md leading-relaxed">
              {meta.workflowSummary ||
                'Every project moves through clear milestones—keeping scope, timelines, and quality transparent for your team.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 mb-10 items-stretch">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="group p-6 lg:p-5 xl:p-7 bg-white border border-[#E8ECF3] rounded-2xl hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col"
              >
                <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 shrink-0 group-hover:bg-[#0894CC] group-hover:text-white transition-colors">
                  {item.step}
                </span>
                <h3 className="text-lg lg:text-base xl:text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          {deliverables.length > 0 && (
            <div className="p-6 sm:p-8 bg-white border border-[#E8ECF3] rounded-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-4">
                Key Project Deliverables You Receive
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#202B45]">
                    <CheckCircle2 className="w-4 h-4 text-[#0894CC] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {relatedServices.length > 0 && (
            <div className="pt-8 border-t border-[#E8ECF3] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#202B45]">
                Explore Related Xortican Services:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {relatedServices.map(({ slug, item }) => (
                  <Link
                    key={slug}
                    to={`/services/${slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8ECF3] text-xs font-semibold text-[#202B45] hover:border-[#0894CC]/50 hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors"
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. CLIENT CONSULTATION CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-7 sm:p-10 xl:p-14 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-8 text-center lg:text-left shadow-sm">
            <div className="lg:flex-1 max-w-2xl min-w-0">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Start With Xortican Techlogic</span>
              </span>
              <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-[#202B45] tracking-tight leading-tight">
                Ready to Discuss Your{' '}
                <span className="text-[#0894CC]">{content.title}</span> Project?
              </h2>
              <p className="text-[#667085] text-sm md:text-base mt-3 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {meta.ctaDescription ||
                  `Let's discuss how our ${content.title.toLowerCase()} team can support your business goals.`}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-7 xl:px-8 py-3.5 bg-[#0894CC] text-white text-sm font-semibold rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] whitespace-nowrap"
              >
                Get a Consultation →
              </button>
              <Link
                to="/services"
                className="px-7 py-3.5 bg-white text-[#202B45] text-sm font-semibold border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors whitespace-nowrap"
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

export default ServiceDetail;
