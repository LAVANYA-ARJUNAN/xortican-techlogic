import {
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react';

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
    <section className="py-20 md:py-24 lg:py-28 bg-[#F5F7FC] border-b border-[#E6EAF2]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Context */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-5">
              Why Choose Xortican
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#172033] tracking-tight leading-[1.18] mb-5">
              Why Businesses Choose Xortican
            </h2>

            <p className="text-[#687386] text-base md:text-lg leading-relaxed mb-8">
              We combine thoughtful engineering, transparent collaboration, and modern technology practices to deliver digital products built for lasting value.
            </p>

            <div className="p-6 rounded-2xl bg-white border border-[#E6EAF2] shadow-[0_4px_20px_rgba(23,32,51,0.03)]">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4263EB]" />
                <p className="text-sm font-bold text-[#172033]">
                  Built Around Your Goals
                </p>
              </div>
              <p className="text-sm text-[#687386] leading-relaxed">
                Every architecture decision, interface, and release milestone is aligned with real business outcomes and long-term maintainability.
              </p>
            </div>
          </div>

          {/* Right Column: 5 Strengths Horizontal Feature List */}
          <div className="lg:col-span-7 space-y-4">
            {STRENGTHS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-white border border-[#E6EAF2] rounded-2xl p-5 sm:p-6 shadow-[0_4px_18px_rgba(23,32,51,0.03)] hover:border-[#4263EB]/40 hover:shadow-[0_12px_28px_-10px_rgba(66,99,235,0.14)] transition-all duration-300 flex items-start gap-4 sm:gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] flex items-center justify-center shrink-0 group-hover:bg-[#4263EB] group-hover:text-white group-hover:border-[#4263EB] transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[#172033] group-hover:text-[#4263EB] transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-xs font-bold text-[#4263EB]/70 tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-[#687386] text-sm sm:text-[15px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
