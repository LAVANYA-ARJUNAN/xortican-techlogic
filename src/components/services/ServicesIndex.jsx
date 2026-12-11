import { Link, useNavigate } from 'react-router-dom';
import {
  Globe,
  ShoppingCart,
  Palette,
  LayoutDashboard,
  Gauge,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  GraduationCap,
  Briefcase,
  Navigation,
  Code2,
  Layers,
  Users,
} from 'lucide-react';
import { CORE_SERVICES } from '../../data/servicesData';
import ServicesHeroImg from '../../assets/strategy/services-hero.jpg';
import PageHero from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';
import SectionHeading, { EyebrowLabel, HighlightWord } from '../common/SectionHeading';

const ICON_MAP = {
  Globe,
  ShoppingCart,
  Palette,
  LayoutDashboard,
  Gauge,
  ShieldCheck,
};

const CORE_CAPABILITY_HIGHLIGHTS = [
  {
    title: 'Web Presence & Commerce',
    desc: 'Company websites, dynamic CMS builds, and online stores built with clean mobile responsiveness and verified payment gateways.',
    icon: Globe,
  },
  {
    title: 'Custom Portals & Software',
    desc: 'Tailored CRM, ERP, analytics dashboards, and internal workflow tools engineered around your team roles.',
    icon: Code2,
  },
  {
    title: 'UI/UX Craft & Optimization',
    desc: 'Figma wireframes, intuitive interfaces, technical SEO structure, and Core Web Vitals speed tuning.',
    icon: Layers,
  },
  {
    title: 'Direct Support & Care',
    desc: 'Ongoing updates, security checks, automated backups, and direct collaboration with our Coimbatore team.',
    icon: Users,
  },
];

const INDUSTRY_SOLUTIONS = [
  {
    title: 'Healthcare & Hospital Systems',
    tag: 'Clinical Workflows',
    description:
      'Patient record portals, appointment scheduling, billing modules, and clinic operations built for reliability.',
    icon: Stethoscope,
    link: '/solutions',
  },
  {
    title: 'Education & Institute CRM',
    tag: 'Academic Ops',
    description:
      'Student admissions, attendance tracking, fee management, and staff dashboards designed for institutions.',
    icon: GraduationCap,
    link: '/portfolio/institute-crm-erp-admin-panel',
  },
  {
    title: 'Enterprise CRM & ERP Suites',
    tag: 'Business Portals',
    description:
      'Custom workflow automation, document control, role-based permissions, and analytics reporting portals.',
    icon: Briefcase,
    link: '/solutions',
  },
  {
    title: 'E-Commerce & Fleet Dispatch',
    tag: 'Commerce & Logistics',
    description:
      'Payment-integrated online stores, real-time cab dispatch panels, and responsive customer interfaces.',
    icon: Navigation,
    link: '/portfolio',
  },
];

const DELIVERY_STANDARDS = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description:
      'We clarify business goals, user workflows, and technical requirements before writing a single line of code.',
  },
  {
    number: '02',
    title: 'UI/UX Prototyping',
    description:
      'Interactive wireframes and clean design systems ensure intuitive navigation across desktop, tablet, and mobile.',
  },
  {
    number: '03',
    title: 'Modern Engineering',
    description:
      'Clean, modular codebases built with React, modern APIs, and responsive CSS for speed and maintainability.',
  },
  {
    number: '04',
    title: 'Launch & Maintenance',
    description:
      'Thorough QA testing, technical SEO readiness, cloud deployment, and dependable ongoing maintenance.',
  },
];

const BUSINESS_BENEFITS = [
  {
    title: 'Practical Full-Stack Ownership',
    detail:
      'Design, frontend, backend APIs, optimization, and maintenance are handled cleanly under one Coimbatore engineering roof.',
  },
  {
    title: 'Predictable Milestone Delivery',
    detail:
      'Work moves through structured weekly demos and clear deliverables aligned with Lean Product and Agile practices.',
  },
  {
    title: 'Maintainable Long-Term Assets',
    detail:
      'Modular React and Node.js architectures ensure your platform remains easy to update, secure, and extend as needs evolve.',
  },
];

const ServicesIndex = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#120D24] min-h-screen text-[#9CA3AF] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <PageHero
        eyebrow="Web & Digital Solutions"
        titlePrefix="Complete"
        titleAccent="Web & Software"
        titleSuffix="Services"
        description="From business websites and e-commerce storefronts to custom CRM portals, UI/UX design, SEO optimization, and ongoing maintenance — Xortican Techlogic builds reliable digital solutions engineered for business growth."
        primaryCta={{
          label: 'Explore All 6 Services',
          onClick: () =>
            document.getElementById('all-services')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        secondaryCta={{
          label: 'Request a Consultation',
          to: '/contact',
        }}
        image={ServicesHeroImg}
        imageAlt="Xortican Techlogic Web Development and Digital Services"
        visualBadge={{
          label: '6 Specialized Delivery Services',
          tag: 'End-to-End Scope',
          icon: Globe,
        }}
      />

      {/* 2. CAPABILITIES OVERVIEW */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <EyebrowLabel className="mb-4">Service Overview</EyebrowLabel>
            <h2 className="font-heading text-[clamp(1.875rem,1.4rem+1.45vw,2.625rem)] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.15] mb-5">
              Practical Digital Services Under{' '}
              <HighlightWord>One Roof</HighlightWord>
            </h2>
            <p className="text-[#667085] text-base leading-relaxed mb-6">
              Based in Gandhipuram, Coimbatore, Xortican Techlogic unites UI/UX design, web and software engineering, search optimization, and ongoing technical care so organizations never have to coordinate fragmented vendors.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/strategy"
                className="px-4 py-2 rounded-full bg-[#120D24] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                Strategy →
              </Link>
              <Link
                to="/engineering"
                className="px-4 py-2 rounded-full bg-[#120D24] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                Engineering →
              </Link>
              <Link
                to="/design"
                className="px-4 py-2 rounded-full bg-[#120D24] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                Design →
              </Link>
              <Link
                to="/ai-and-data"
                className="px-4 py-2 rounded-full bg-[#120D24] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                AI &amp; Data →
              </Link>
            </div>
          </Reveal>

          <StaggerGroup staggerDelay={0.1} className="lg:col-span-7 grid sm:grid-cols-2 gap-5 items-stretch">
            {CORE_CAPABILITY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} direction="up" className="h-full">
                  <div className="bg-white border border-[#E8ECF3] rounded-2xl p-6 shadow-[0_4px_18px_rgba(32,43,69,0.03)] hover:-translate-y-1 hover:border-[#0894CC]/40 transition-all duration-300 h-full flex flex-col">
                    <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#202B45] leading-snug mb-2 sm:min-h-[2.75rem] lg:min-h-[3rem] xl:min-h-0">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#667085] leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. SIX CORE SERVICES GRID */}
      <section id="all-services" className="scroll-mt-20 py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <SectionHeading
            eyebrow="What We Deliver"
            titlePrefix="Our Six Core"
            titleHighlight="Services"
            description="End-to-end web development, online commerce, UI/UX design, custom web applications, SEO, and ongoing support tailored for modern businesses."
            align="center"
            className="mb-14"
          />

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
            {CORE_SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.iconName] || Globe;
              return (
                <StaggerItem key={service.id} direction="up" className="h-full">
                  <div
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="group bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 hover:-translate-y-1.5 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 xl:gap-3 mb-6">
                        <div className="w-11 h-11 xl:w-12 xl:h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all duration-300 shrink-0">
                          <IconComponent className="w-5 h-5 xl:w-6 xl:h-6" />
                        </div>
                        <span className="px-2.5 xl:px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-[10px] xl:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0">
                          {service.category}
                        </span>
                      </div>

                      <h3 className="text-xl lg:text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] lg:min-h-[3.25rem] xl:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-[#667085] text-sm leading-relaxed mb-6 md:min-h-[4.25rem] lg:min-h-[5.5rem] xl:min-h-[4.25rem]">
                        {service.description}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs font-medium text-[#202B45]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0894CC] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E8ECF3] flex items-center justify-between gap-3">
                      <Link
                        to={`/services/${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[#0894CC] text-xs font-semibold hover:text-[#0679A8] transition-colors"
                      >
                        <span>Service Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <Link
                        to="/contact"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-semibold text-[#202B45] hover:text-[#0894CC] transition-colors"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. BUSINESS APPLICATIONS & INDUSTRIES */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Business Applications</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Platforms Built for{' '}
                <span className="heading-highlight text-[#A855F7]">Real Operations</span>
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <p className="text-[#667085] text-base max-w-md leading-relaxed">
                Every service translates into structured, dependable software tailored to how teams work daily.
              </p>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {INDUSTRY_SOLUTIONS.map((item) => {
              const IconComp = item.icon;
              return (
                <StaggerItem key={item.title} direction="up" className="h-full">
                  <Link
                    to={item.link}
                    className="group p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[#667085] text-sm leading-relaxed mb-5">
                        {item.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0894CC]">
                      <span>View Work</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. BENEFITS & HOW WE DELIVER */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3] overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal direction="left" className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Benefits &amp; Delivery</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                How We <span className="heading-highlight text-[#A855F7]">Deliver</span> Every Project
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="flex flex-wrap gap-2.5">
              <Link
                to="/methods/design-thinking"
                className="px-4 py-2 rounded-full bg-[#0B0816] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                Design Thinking →
              </Link>
              <Link
                to="/methods/agile-delivery"
                className="px-4 py-2 rounded-full bg-[#0B0816] border border-white/10 text-xs font-semibold text-white hover:border-[#A855F7]/50 hover:text-[#A855F7] transition-colors"
              >
                Agile Delivery →
              </Link>
            </Reveal>
          </div>

          <div className="relative">
            <TimelineProgressLine className="hidden xl:block absolute top-12 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0" />
            <StaggerGroup staggerDelay={0.1} className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10 items-stretch">
              {DELIVERY_STANDARDS.map((step, index) => (
                <StaggerItem
                  key={step.number}
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  className="h-full"
                >
                  <div className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:-translate-y-1.5 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
                    <div>
                      <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all">
                        {step.number}
                      </span>
                      <h3 className="text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-[#667085] text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {BUSINESS_BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title} direction="up" className="h-full">
                <div className="p-6 rounded-2xl border border-[#E8ECF3] bg-white shadow-xs hover:border-[#0894CC]/40 transition-colors h-full flex flex-col">
                  <h3 className="text-base font-bold text-[#202B45] leading-snug mb-2 md:min-h-[2.75rem] xl:min-h-0">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#667085] leading-relaxed">{benefit.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-16 md:py-24 bg-[#0B0816]">
        <div className="container">
          <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Start Your Project</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight max-w-3xl mx-auto">
                Need a Reliable Partner for Your{' '}
                <span className="text-[#0894CC]">Next Web Solution?</span>
              </h2>
            </Reveal>
            <Reveal direction="up" delay={0.14}>
              <p className="mt-5 text-[#667085] text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                Share your requirements with Xortican Techlogic and receive a practical roadmap, timeline, and technical plan.
              </p>
            </Reveal>
            <Reveal direction="scale" delay={0.2} className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Contact Us Today →
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                View Our Portfolio
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesIndex;
