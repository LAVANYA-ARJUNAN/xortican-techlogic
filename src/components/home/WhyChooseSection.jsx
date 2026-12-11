import {
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import { EyebrowLabel, HighlightWord } from '../common/SectionHeading';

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
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-x-clip">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Context */}
          <Reveal direction="left" className="lg:col-span-5 lg:sticky lg:top-28">
            <EyebrowLabel className="mb-3.5">OUR ADVANTAGE</EyebrowLabel>

            <h2 className="font-heading text-[clamp(1.875rem,1.4rem+1.55vw,2.875rem)] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.15] mb-5">
              Why Choose{' '}
              <HighlightWord>Xortican?</HighlightWord>
            </h2>

            <p className="text-[#667085] text-base md:text-lg leading-relaxed mb-8">
              We combine thoughtful engineering, transparent collaboration, and modern technology practices to deliver digital products built for lasting value.
            </p>

            <div className="p-6 rounded-2xl bg-white border border-[#E8ECF3] shadow-[0_6px_24px_rgba(32,43,69,0.04)]">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F28533]" />
                <p className="text-sm font-bold text-[#202B45]">
                  Built Around Your Goals
                </p>
              </div>
              <p className="text-sm text-[#667085] leading-relaxed">
                Every architecture decision, interface, and release milestone is aligned with real business outcomes and long-term maintainability.
              </p>
            </div>
          </Reveal>

          {/* Right Column: 5 Strengths Horizontal Feature List */}
          <StaggerGroup staggerDelay={0.1} className="lg:col-span-7 space-y-4">
            {STRENGTHS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} direction="right">
                  <div className="group bg-white border border-[#E8ECF3] rounded-2xl p-5 sm:p-6 shadow-[0_4px_18px_rgba(32,43,69,0.03)] hover:-translate-y-0.5 hover:border-[#0894CC]/50 hover:shadow-[0_12px_28px_rgba(8,148,204,0.12)] transition-all duration-300 flex items-start gap-4 sm:gap-5">
                    <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#1D2945] group-hover:text-[#0894CC] transition-colors">
                          {item.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tabular-nums">
                          {item.number}
                        </span>
                      </div>
                      <p className="text-[#667085] text-sm sm:text-[15px] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
