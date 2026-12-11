import { Link } from 'react-router-dom';
import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';

const DESIGN_STEPS = [
  {
    step: '01',
    title: 'Research & Flows',
    desc: 'Understand users, review existing friction points, and map straightforward screen journeys.',
  },
  {
    step: '02',
    title: 'Wireframing',
    desc: 'Outline layout hierarchy and content placement in clean low-fidelity wireframes.',
  },
  {
    step: '03',
    title: 'Visual UI & Systems',
    desc: 'Craft responsive Figma screens, typography rules, and reusable component states.',
  },
  {
    step: '04',
    title: 'Prototype & Handoff',
    desc: 'Review interactive flows with your team and deliver structured developer specs.',
  },
];

const DesignWorkflow = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal direction="down" distance={16} duration={0.5}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Design Workflow</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                From Sketch to <span className="text-[#0894CC]">Design System</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.14}>
            <Link
              to="/methods/design-thinking"
              className="text-xs font-semibold text-[#0894CC] hover:text-[#0679A8] inline-flex items-center gap-1 transition-colors"
            >
              Read About Design Thinking →
            </Link>
          </Reveal>
        </div>

        <TimelineProgressLine className="hidden lg:block mb-6 rounded-full" />

        <StaggerGroup staggerDelay={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
          {DESIGN_STEPS.map((item) => (
            <StaggerItem key={item.step} direction="up" className="h-full">
              <div className="group p-7 lg:p-5 xl:p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] hover:-translate-y-1 transition-all duration-300 h-full">
                <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#667085] leading-relaxed">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default DesignWorkflow;
