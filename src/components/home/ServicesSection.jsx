import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Globe,
  Palette,
  Smartphone,
} from 'lucide-react';

const SERVICES = [
  {
    title: 'Web Development',
    description:
      'High-performance, responsive web applications built with modern frameworks for speed, security, and long-term scalability.',
    link: '/services/web-development',
    icon: Globe,
  },
  {
    title: 'Mobile App Development',
    description:
      'Native and cross-platform iOS and Android applications engineered for smooth interactions, offline resilience, and daily engagement.',
    link: '/services/mobile-apps',
    icon: Smartphone,
  },
  {
    title: 'Software Development',
    description:
      'Custom software platforms, APIs, and enterprise systems tailored to automate workflows and solve complex business challenges.',
    link: '/engineering',
    icon: Code2,
  },
  {
    title: 'UI/UX Design',
    description:
      'User-centered interfaces and cohesive design systems crafted to simplify journeys, strengthen brand identity, and improve usability.',
    link: '/services/uiux-design',
    icon: Palette,
  },
  {
    title: 'Cloud Solutions',
    description:
      'Resilient, auto-scaling cloud architectures and DevOps pipelines designed for high availability, security, and operational efficiency.',
    link: '/services/cloud-architecture',
    icon: Cloud,
  },
  {
    title: 'AI & Machine Learning',
    description:
      'Intelligent models, predictive analytics, and automated workflows integrated into production software to unlock smarter decisions.',
    link: '/services/machine-learning',
    icon: Bot,
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services-overview"
      className="py-20 md:py-24 lg:py-28 bg-[#F5F7FC] border-b border-[#E6EAF2]"
    >
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#172033] tracking-tight leading-[1.18] mb-4">
            Solutions That Drive Digital Growth
          </h2>
          <p className="text-[#687386] text-base md:text-lg leading-relaxed">
            From innovative ideas to powerful digital products, we deliver technology solutions that help businesses move forward.
          </p>
        </div>

        {/* 3-Column Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                to={service.link}
                className="group bg-white border border-[#E6EAF2] rounded-2xl p-7 sm:p-8 shadow-[0_4px_20px_rgba(23,32,51,0.03)] hover:-translate-y-1 hover:border-[#4263EB]/40 hover:shadow-[0_18px_36px_-12px_rgba(66,99,235,0.16)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] flex items-center justify-center mb-6 group-hover:bg-[#4263EB] group-hover:text-white group-hover:border-[#4263EB] transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>

                  <h3 className="text-xl font-bold text-[#172033] mb-3 group-hover:text-[#4263EB] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#687386] text-sm md:text-[15px] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6EAF2] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#4263EB]">
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
