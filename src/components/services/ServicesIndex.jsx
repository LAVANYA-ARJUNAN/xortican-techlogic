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
import { HeroReveal } from '../animations/Reveal';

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
      <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
        <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <HeroReveal direction="down" delay={0.04} distance={18}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>Web &amp; Digital Solutions</span>
              </div>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.12} distance={24}>
              <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
                Complete{' '}
                <span className="heading-highlight text-[#A855F7]">Web &amp; Software</span>{' '}
                Services
              </h1>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.22} distance={20}>
              <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
                From business websites and e-commerce storefronts to custom CRM portals, UI/UX design, SEO optimization, and ongoing maintenance — Xortican Technologies builds reliable digital solutions engineered for business growth.
              </p>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.3} distance={18} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => document.getElementById('all-services')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore All 6 Services →
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                Request a Consultation
              </button>
            </HeroReveal>
          </div>

          <HeroReveal direction="right" delay={0.16} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={ServicesHeroImg}
                alt="Xortican Techlogic Web Development and Digital Services"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. CAPABILITIES OVERVIEW */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Service Overview</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-5">
              Practical Digital Services Under{' '}
              <span className="heading-highlight text-[#A855F7]">One Roof</span>
            </h2>
            <p className="text-[#9CA3AF] text-base leading-relaxed mb-6">
              Based in Gandhipuram, Coimbatore, Xortican Technologies unites UI/UX design, web and software engineering, search optimization, and ongoing technical care so organizations never have to coordinate fragmented vendors.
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
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {CORE_CAPABILITY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#120D24] border border-white/10 rounded-2xl p-6 shadow-[0_4px_18px_rgba(0,0,0,0.03)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SIX CORE SERVICES GRID */}
      <section id="all-services" className="scroll-mt-20 py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>What We Deliver</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Our Six Core <span className="heading-highlight text-[#A855F7]">Services</span>
            </h2>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              End-to-end web development, online commerce, UI/UX design, custom web applications, SEO, and ongoing support tailored for modern businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {CORE_SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.iconName] || Globe;
              return (
                <div
                  key={service.id}
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="group bg-[#0B0816] border border-white/10 rounded-2xl p-8 hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-[11px] font-semibold uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-medium text-white"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[#A855F7] text-xs font-semibold hover:text-[#9333EA] transition-colors"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      to="/contact"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-white hover:text-[#A855F7] transition-colors"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BUSINESS APPLICATIONS & INDUSTRIES */}
      <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>Business Applications</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Platforms Built for{' '}
                <span className="heading-highlight text-[#A855F7]">Real Operations</span>
              </h2>
            </div>

            <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
              Every service translates into structured, dependable software tailored to how teams work daily.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {INDUSTRY_SOLUTIONS.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className="group p-7 bg-[#120D24] border border-white/10 rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-[10px] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#A855F7] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7]">
                    <span>View Work</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BENEFITS & HOW WE DELIVER */}
      <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>Benefits &amp; Delivery</span>
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                How We <span className="heading-highlight text-[#A855F7]">Deliver</span> Every Project
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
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
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 items-stretch">
            {DELIVERY_STANDARDS.map((step) => (
              <div
                key={step.number}
                className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[#16243B] text-[#22D3EE] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                  <h3 className="text-lg xl:text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 rounded-2xl border border-white/10 bg-[#120D24] shadow-xs"
              >
                <h3 className="text-base font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-16 md:py-24 bg-[#0B0816]">
        <div className="container">
          <div className="bg-[#120D24] border border-white/10 rounded-3xl p-8 md:p-16 text-center shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Start Your Project</span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl mx-auto">
              Need a Reliable Partner for Your{' '}
              <span className="heading-highlight text-[#A855F7]">Next Web Solution?</span>
            </h2>
            <p className="mt-5 text-[#9CA3AF] text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Share your requirements with Xortican Technologies and receive a practical roadmap, timeline, and technical plan.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
              >
                Contact Us Today →
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesIndex;
