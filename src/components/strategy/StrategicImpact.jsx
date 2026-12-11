import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';

const STRATEGY_PROCESS = [
  {
    step: '01',
    title: 'Align Business Goals',
    detail: 'Clarify commercial priorities, target audiences, and success criteria with leadership.',
  },
  {
    step: '02',
    title: 'Map User Workflows',
    detail: 'Document daily user tasks, team roles, and bottlenecks across current processes.',
  },
  {
    step: '03',
    title: 'Define Scope & Stack',
    detail: 'Establish MVP priorities, database structure, integrations, and technical choices.',
  },
  {
    step: '04',
    title: 'Sequence Roadmap',
    detail: 'Deliver an actionable sprint schedule, UI/UX wireframe plan, and transparent estimate.',
  },
];

const StrategicImpact = () => {
  return (
    <section className="bg-[#0B0816] py-16 md:py-24 border-b border-white/10">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Strategy Process</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              From Idea to <span className="heading-highlight text-[#A855F7]">Actionable Plan</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <p className="text-[#667085] text-sm md:text-base max-w-md leading-relaxed">
              Four focused steps turn open-ended business challenges into clear technical blueprints.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          <TimelineProgressLine className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0" />
          <StaggerGroup staggerDelay={0.11} className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 items-stretch">
            {STRATEGY_PROCESS.map((item, idx) => (
              <StaggerItem
                key={item.step}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <div className="group bg-white border border-[#E8ECF3] rounded-2xl p-7 lg:p-5 xl:p-7 shadow-xs hover:-translate-y-1.5 hover:border-[#0894CC]/50 hover:shadow-md transition-all flex flex-col justify-between h-full">
                  <div>
                    <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white group-hover:scale-105 transition-all">
                      {item.step}
                    </span>
                    <h3 className="text-lg lg:text-base xl:text-lg font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] lg:min-h-[3rem] xl:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default StrategicImpact;
