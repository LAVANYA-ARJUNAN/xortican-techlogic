import { Layers, Building2, Code2, MessageSquare, ShieldCheck, RefreshCw } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const PRINCIPLES = [
  {
    title: 'Integrated Four-Pillar Studio',
    description:
      'Product strategy, UI/UX design, software engineering, and AI & data specialists collaborate closely—avoiding fragmented handoffs.',
    icon: Layers,
  },
  {
    title: 'Domain-Ready Business Systems',
    description:
      'Hands-on experience delivering management software across healthcare, education, CRM/ERP operations, document control, and fleet dispatch.',
    icon: Building2,
  },
  {
    title: 'Modern Full-Stack Foundations',
    description:
      'Built on proven ecosystems—React, Next.js, Node.js, MongoDB, PostgreSQL, and Python/FastAPI—so codebases remain maintainable.',
    icon: Code2,
  },
  {
    title: 'Clear Technical Communication',
    description:
      'Direct collaboration with engineers from Coimbatore and transparent milestone reviews keep scope and timelines unambiguous.',
    icon: MessageSquare,
  },
  {
    title: 'Quality & Security Discipline',
    description:
      'Responsive cross-device checks, clean API validation, and security awareness are embedded into our regular development workflow.',
    icon: ShieldCheck,
  },
  {
    title: 'Continuous Refinement',
    description:
      'We iterate thoughtfully alongside client feedback, keeping software adaptable as operational needs evolve.',
    icon: RefreshCw,
  },
];

const WhyChooseSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-x-clip border-b border-white/10">
      <div className="container">
        {/* Balanced Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Why Choose Xortican</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Why Teams Partner With{' '}
              <span className="heading-highlight text-[#A855F7]">Xortican Techlogic</span>
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
              From startups shaping a first MVP to businesses modernizing legacy operations, partners choose us for grounded engineering and responsive collaboration.
            </p>
          </Reveal>
        </div>

        {/* Even 2-Column Horizontal Feature Tiles */}
        <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <StaggerItem key={item.title} direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                <div className="group bg-[#0B0816] border border-white/10 rounded-2xl p-6 sm:p-7 hover:-translate-y-1 hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex items-start gap-5 h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-[#A855F7] transition-colors">
                        {item.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default WhyChooseSection;
