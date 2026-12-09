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
      className="scroll-mt-20 py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]"
    >
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Our Services</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#202B45] tracking-tight leading-[1.18] mb-4">
            Solutions That Drive{' '}
            <span className="text-[#0894CC]">Digital Growth</span>
          </h2>
          <p className="text-[#667085] text-base md:text-lg leading-relaxed">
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
                className="group bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-6 xl:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-6 group-hover:bg-[#0894CC] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>

                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#667085] text-sm md:text-[15px] leading-relaxed mb-6 lg:min-h-[6.5rem] xl:min-h-[5rem]">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8ECF3] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0894CC]">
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
