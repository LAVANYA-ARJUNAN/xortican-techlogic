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
} from 'lucide-react';
import { CORE_SERVICES } from '../../data/servicesData';
import ServicesHeroImg from '../../assets/strategy/services-hero.jpg';

const ICON_MAP = {
  Globe,
  ShoppingCart,
  Palette,
  LayoutDashboard,
  Gauge,
  ShieldCheck,
};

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

const ServicesIndex = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen text-[#667085] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-white pt-4 pb-12 md:pt-5 md:pb-14 lg:pt-6 lg:pb-16 border-b border-[#E8ECF3]">
        <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Web &amp; Digital Solutions
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
              Complete{' '}
              <span className="text-[#5279D9]">Web &amp; Software</span>{' '}
              Services
            </h1>

            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              From business websites and e-commerce storefronts to custom CRM portals, UI/UX design, SEO optimization, and ongoing maintenance — Xortican Techlogic builds digital solutions engineered to grow your business.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => document.getElementById('all-services')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                Explore All 6 Services →
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
              >
                Request a Consultation
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(82,121,217,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={ServicesHeroImg}
                alt="Xortican Techlogic Web Development and Digital Services"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIX CORE SERVICES GRID */}
      <section id="all-services" className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              What We Deliver
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
              Our Six Core <span className="text-[#5279D9]">Services</span>
            </h2>
            <p className="text-[#667085] text-base md:text-lg leading-relaxed">
              End-to-end web development, design, optimization, and support tailored for modern businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {CORE_SERVICES.map((service) => {
              const IconComponent = ICON_MAP[service.iconName] || Globe;
              return (
                <div
                  key={service.id}
                  onClick={() => navigate(`/services/${service.slug}`)}
                  className="group bg-white border border-[#E8ECF3] rounded-2xl p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.12)] transition-all duration-300 flex flex-col justify-between cursor-pointer h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#EAF0FF] text-[#5279D9] flex items-center justify-center group-hover:bg-[#5279D9] group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#F7F9FC] border border-[#E8ECF3] text-[#667085] text-[11px] font-semibold uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-[#667085] text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs font-medium text-[#202B45]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#5279D9] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E8ECF3] flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-[#5279D9] text-xs font-semibold hover:text-[#3F66C5] transition-colors"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      to="/contact"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-[#202B45] hover:text-[#5279D9] transition-colors"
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

      {/* 3. HOW WE DELIVER */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3]">
        <div className="container">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              Delivery Process
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
              How We <span className="text-[#5279D9]">Deliver</span> Every Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {DELIVERY_STANDARDS.map((step) => (
              <div
                key={step.number}
                className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[#EAF0FF] text-[#5279D9] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#5279D9] group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#667085] text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-16 md:py-24 bg-[#F7F9FC]">
        <div className="container">
          <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Start Your Project
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight max-w-3xl mx-auto">
              Need a Reliable Partner for Your{' '}
              <span className="text-[#5279D9]">Next Web Solution?</span>
            </h2>
            <p className="mt-5 text-[#667085] text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Share your requirements with Xortican Techlogic and receive a tailored roadmap, timeline, and technical plan.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                Contact Us Today →
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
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
