import { Cpu, Globe, ShieldCheck, Zap } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const services = [
  {
    title: 'Cloud Infrastructure',
    description: 'High-availability server architectures designed for zero-latency global scaling.',
    icon: Globe,
  },
  {
    title: 'Performance Optimization',
    description: 'Deep-level code audits and database tuning to ensure lightning-fast load times.',
    icon: Zap,
  },
  {
    title: 'Enterprise Security',
    description: 'End-to-end encryption and compliance-ready security protocols for sensitive data.',
    icon: ShieldCheck,
  },
  {
    title: 'Custom AI Integration',
    description: 'Deploying proprietary LLMs and machine learning models into your existing workflow.',
    icon: Cpu,
  },
];

const SolutionServices = () => {
  return (
    <section id="solution-services" className="scroll-mt-20 py-16 md:py-24 bg-[#0B0816] overflow-hidden border-b border-white/10">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-end mb-16">
          <Reveal direction="left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              Core Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Solving Complex{' '}
              <span className="heading-highlight text-[#A855F7]">Engineering Challenges</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <p className="text-[#667085] text-base md:text-lg lg:border-l lg:border-[#E8ECF3] lg:pl-10">
              We don&apos;t just build apps; we architect ecosystems. Our approach combines battle-tested engineering with the latest innovations in digital scalability.
            </p>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={index} direction="up" className="h-full">
                <div className="group p-8 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col h-full">
                  <div className="mb-6 inline-flex w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.5rem] group-hover:text-[#0894CC] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-[#667085] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default SolutionServices;
