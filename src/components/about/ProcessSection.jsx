import { PenTool, Blocks, MonitorCheck, Users } from 'lucide-react';

const STUDIO_STANDARDS = [
  {
    code: '01',
    title: 'Design Before Code',
    summary:
      'Every product engagement begins by validating user journeys, information hierarchy, and data models—eliminating guesswork before engineering sprints start.',
    practices: ['User Flow Mapping', 'UI Wireframing', 'Schema Planning'],
    icon: PenTool,
  },
  {
    code: '02',
    title: 'Modular Full-Stack Craft',
    summary:
      'We structure React, Next.js, Node.js, and Python/FastAPI applications around clean component boundaries and predictable APIs so software stays easy to extend.',
    practices: ['Reusable UI Systems', 'API-First Backends', 'Clean Documentation'],
    icon: Blocks,
  },
  {
    code: '03',
    title: 'Cross-Viewport Verification',
    summary:
      'Before any release ships, our team audits typography, spacing, forms, and interactive states across desktop, laptop, tablet, and mobile screens.',
    practices: ['Desktop & Mobile QA', 'Accessible Markup', 'Performance Audits'],
    icon: MonitorCheck,
  },
  {
    code: '04',
    title: 'Direct Engineer Partnership',
    summary:
      'From our Coimbatore studio, clients work directly alongside the engineers building their platform—with transparent demos, structured reviews, and clean handover.',
    practices: ['Transparent Demos', 'Milestone Reviews', 'Guided Handover'],
    icon: Users,
  },
];

const ProcessSection = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#0B0816] border-b border-white/10">
      <div className="relative z-10 container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Studio Culture &amp; Standards</span>
            </span>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              How We Think &amp; Build Inside{' '}
              <span className="heading-highlight text-[#A855F7]">Our Studio</span>
            </h2>
          </div>

          <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
            Practical engineering habits at Xortican Techlogic keep codebases reliable, interfaces intuitive, and communication clear.
          </p>
        </div>

        {/* 2x2 Engineering Standards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STUDIO_STANDARDS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.code}
                className="group bg-[#120D24] border border-white/10 rounded-3xl p-8 shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white transition-colors shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tracking-wider uppercase">
                      Standard {item.code}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap gap-2">
                  {item.practices.map((practice) => (
                    <span
                      key={practice}
                      className="text-xs font-medium bg-[#0B0816] border border-white/10 px-3.5 py-1 rounded-full text-white"
                    >
                      {practice}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
