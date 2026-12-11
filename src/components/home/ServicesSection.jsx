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
import { Reveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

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
      className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] border-b border-white/10"
    >
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Our Services</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-tight leading-[1.18] mb-4">
              Solutions That Drive{' '}
              <span className="heading-highlight text-[#A855F7]">Digital Growth</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              From innovative ideas to powerful digital products, we deliver technology solutions that help businesses move forward.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Service Cards Grid */}
        <StaggerGrid staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.title} direction="up" className="h-full">
                <Link
                  to={service.link}
                  className="group glass-card h-full rounded-2xl p-7 sm:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:-translate-y-1.5 hover:border-[#A855F7]/60 hover:shadow-[0_18px_42px_rgba(168,85,247,0.25)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center mb-6 group-hover:bg-[#A855F7] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm md:text-[15px] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#A855F7]">
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default ServicesSection;
