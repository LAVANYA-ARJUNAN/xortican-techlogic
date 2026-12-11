import {
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

const STRENGTHS = [
  {
    number: '01',
    title: 'Innovation Driven',
    description: 'We embrace modern ideas and technologies.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Client Focused',
    description: 'We prioritize business needs and user experience.',
    icon: Users,
  },
  {
    number: '03',
    title: 'Scalable Solutions',
    description: 'We build with future growth in mind.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Quality Focused',
    description: 'We emphasize reliable and maintainable solutions.',
    icon: ShieldCheck,
  },
  {
    number: '05',
    title: 'Collaborative Approach',
    description: 'We value communication and teamwork.',
    icon: Handshake,
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Context */}
          <Reveal direction="left" className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Why Choose Xortican</span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-tight leading-[1.18] mb-5">
              Why Businesses Choose{' '}
              <span className="heading-highlight text-[#A855F7]">Xortican</span>
            </h2>

            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8">
              We combine thoughtful engineering, transparent collaboration, and modern technology practices to deliver digital products built for lasting value.
            </p>

            <div className="p-6 rounded-2xl bg-[#120D24] border border-white/10 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" />
                <p className="text-sm font-bold text-white">
                  Built Around Your Goals
                </p>
              </div>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Every architecture decision, interface, and release milestone is aligned with real business outcomes and long-term maintainability.
              </p>
            </div>
          </Reveal>

          {/* Right Column: 5 Strengths Horizontal Feature List */}
          <StaggerGrid staggerDelay={0.1} className="lg:col-span-7 space-y-4">
            {STRENGTHS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} direction="right">
                  <div className="group glass-card rounded-2xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:border-[#A855F7]/60 hover:shadow-[0_14px_34px_rgba(168,85,247,0.2)] transition-all duration-300 flex items-start gap-4 sm:gap-5">
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center shrink-0 group-hover:bg-[#A855F7] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#A855F7] transition-colors">
                        {item.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-[#9CA3AF] text-sm sm:text-[15px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
