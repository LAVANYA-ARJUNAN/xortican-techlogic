import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import PageHero from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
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
      <div className="min-h-[70vh] flex items-center justify-center bg-[#120D24] text-white px-6">
        <div className="text-center space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest">
            404
          </span>
          <h1 className="text-3xl font-bold text-white">Service Not Found</h1>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="px-7 py-3 bg-[#A855F7] text-white rounded-full text-sm font-semibold hover:bg-[#9333EA] transition-colors cursor-pointer"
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
    <div className="bg-[#120D24] min-h-screen text-[#9CA3AF]">
      {/* 1. SERVICE HERO */}
      <PageHero
        eyebrow={content.subtitle}
        titlePrefix={content.title.split(' ')[0]}
        titleAccent={content.title.split(' ').slice(1).join(' ')}
        description={content.description}
        highlights={highlights}
        primaryCta={{
          label: 'Request Consultation',
          to: '/contact',
        }}
        secondaryCta={{
          label: "See What's Included",
          icon: 'down',
          onClick: () =>
            document.getElementById('service-overview')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        image={heroImage}
        imageAlt={`${content.title} at Xortican Techlogic`}
        visualBadge={{
          label: `${content.title} Delivery`,
          tag: 'Core Capability',
          icon: Layers,
        }}
      />

      {/* 2. WHAT XORTICAN DELIVERS & KEY CAPABILITIES */}
      <section id="service-overview" className="scroll-mt-20 py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Side: Detailed Service Explanation */}
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                  <span>What We Deliver</span>
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  {meta.overviewTitle || 'Solutions Built for'}{' '}
                  <span className="heading-highlight text-[#A855F7]">{meta.overviewAccent || content.title}</span>
                </h2>
              </div>

              <div className="space-y-4 text-[#9CA3AF] leading-relaxed text-sm sm:text-base text-justify">
                <p>{content.details}</p>
                {meta.businessValue && <p>{meta.businessValue}</p>}
              </div>
            </Reveal>

            {/* Right Side: 4 Core Service Modules */}
            <StaggerGroup staggerDelay={0.09} className="lg:col-span-7 grid sm:grid-cols-2 gap-5 xl:gap-6 items-stretch">
              {content.features?.map((feature, index) => (
                <StaggerItem key={feature.name} direction="up" className="h-full">
                  <div className="group h-full p-6 xl:p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between">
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
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Aligned Summary Row: Primary Stack (5 cols) + Ideal For (7 cols) */}
          <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <Reveal
              direction="left"
              className={`${
                idealFor.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
              } p-7 sm:p-8 border border-white/10 bg-[#120D24] rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col justify-start`}
            >
              <p className="text-xs text-[#9CA3AF] font-bold uppercase tracking-widest mb-4">
                Primary Stack &amp; Tooling
              </p>
              <div className="flex flex-wrap gap-2.5">
                {(content.primaryStack || '')
                  .split(/\s*•\s*/)
                  .filter(Boolean)
                  .map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-[#2D1B4E] border border-[#A855F7]/20 text-xs sm:text-sm font-semibold text-[#A855F7]"
                    >
                      {tool}
                    </span>
                  ))}
              </div>
            </Reveal>

            {idealFor.length > 0 && (
              <Reveal direction="right" delay={0.1} className="lg:col-span-7 p-7 sm:p-8 border border-[#E8ECF3] bg-white rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] flex flex-col justify-start">
                <p className="text-xs text-[#F28533] font-bold uppercase tracking-widest mb-4">
                  Ideal For
                </p>
                <ul className="space-y-3">
                  {idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE XORTICAN & STRATEGIC PILLARS */}
      <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-14 gap-6">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>{content.philosophy?.tag || 'Core Philosophy'}</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                {content.philosophy?.title}{' '}
                <span className="heading-highlight text-[#A855F7]">{content.philosophy?.titleStroke}</span>
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <p className="text-[#667085] max-w-md text-sm md:text-base lg:border-l-2 lg:border-[#E8ECF3] lg:pl-6 leading-relaxed">
                {content.philosophy?.sidebar}
              </p>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {content.pillars?.map((pillar, index) => (
              <StaggerItem
                key={pillar.title}
                direction="up"
                className={`h-full ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="group p-7 lg:p-6 xl:p-8 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col h-full">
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
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. DELIVERY PROCESS, DELIVERABLES & RELATED SERVICES */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>How We Work</span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                How Xortican Delivers{' '}
                <span className="heading-highlight text-[#A855F7]">{content.title}</span>
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <p className="text-[#667085] text-sm md:text-base max-w-md leading-relaxed">
                {meta.workflowSummary ||
                  'Every project moves through clear milestones—keeping scope, timelines, and quality transparent for your team.'}
              </p>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 mb-10 items-stretch">
            {workflowSteps.map((item, idx) => (
              <StaggerItem
                key={item.step}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <div className="group p-6 lg:p-5 xl:p-7 bg-white border border-[#E8ECF3] rounded-2xl hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col h-full">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 shrink-0 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all">
                    {item.step}
                  </span>
                  <h3 className="text-lg lg:text-base xl:text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {deliverables.length > 0 && (
            <Reveal direction="up" className="p-6 sm:p-8 bg-white border border-[#E8ECF3] rounded-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-4">
                Key Project Deliverables You Receive
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-medium text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {relatedServices.length > 0 && (
            <Reveal direction="none" className="pt-8 border-t border-[#E8ECF3] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#202B45]">
                Explore Related Xortican Services:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {relatedServices.map(({ slug, item }) => (
                  <Link
                    key={slug}
                    to={`/services/${slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#120D24] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 5. CLIENT CONSULTATION CTA */}
      <section className="py-16 md:py-24 bg-[#120D24]">
        <div className="container">
          <Reveal direction="scale" className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-7 sm:p-10 xl:p-14 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-8 text-center lg:text-left shadow-sm">
            <div className="lg:flex-1 max-w-2xl min-w-0">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Start With Xortican Techlogic</span>
              </span>
              <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-[#202B45] tracking-tight leading-tight">
                Ready to Discuss Your{' '}
                <span className="heading-highlight text-[#A855F7]">{content.title}</span> Project?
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
                className="cursor-pointer px-7 xl:px-8 py-3.5 bg-[#0894CC] text-white text-sm font-semibold rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] whitespace-nowrap"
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
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
