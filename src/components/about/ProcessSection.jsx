import { PenTool, Blocks, MonitorCheck, Users } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Studio Culture &amp; Standards</span>
            </span>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              How We Think &amp; Build Inside{' '}
              <span className="heading-highlight text-[#A855F7]">Our Studio</span>
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <p className="text-[#667085] text-base max-w-md leading-relaxed">
              Practical engineering habits at Xortican Techlogic keep codebases reliable, interfaces intuitive, and communication clear.
            </p>
          </Reveal>
        </div>

        {/* 2x2 Engineering Standards Bento Grid */}
        <StaggerGroup staggerDelay={0.11} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {STUDIO_STANDARDS.map((item) => {
            const IconComponent = item.icon;
            return (
              <StaggerItem key={item.code} direction="up" className="h-full">
                <div className="group bg-white border border-[#E8ECF3] rounded-3xl p-7 lg:p-8 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col h-full">
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tracking-wider uppercase">
                        Standard {item.code}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[4rem] group-hover:text-[#0894CC] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-[#667085] text-sm sm:text-base leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E8ECF3]">
                    <div className="flex flex-wrap gap-2 items-start content-start md:min-h-[6rem] lg:min-h-[3.75rem]">
                      {item.practices.map((practice) => (
                        <span
                          key={practice}
                          className="text-xs font-medium bg-[#F7F9FC] border border-[#E8ECF3] px-3 py-1 rounded-full text-[#202B45]"
                        >
                          {practice}
                        </span>
                      ))}
                    </div>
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

export default ProcessSection;
