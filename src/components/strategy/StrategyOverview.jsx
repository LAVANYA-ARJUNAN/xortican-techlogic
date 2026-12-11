import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const STRATEGY_FOCUS = [
  {
    code: '01',
    title: 'Business & Operational Alignment',
    detail:
      'Every feature in a roadmap should serve a real workflow—whether reducing manual coordination, capturing qualified leads, or streamlining internal approvals.',
  },
  {
    code: '02',
    title: 'Disciplined MVP Scoping',
    detail:
      'Instead of attempting everything in one giant release, we help teams prioritize essential capabilities first and expand cleanly in planned phases.',
  },
  {
    code: '03',
    title: 'Pragmatic Technology Decisions',
    detail:
      'We evaluate custom builds versus ready-made integrations, database choices, and maintenance overhead so your platform stays sustainable.',
  },
];

const StrategyOverview = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <Reveal direction="left" className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Why Strategy First</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-5">
            Reducing Software Risk Through{' '}
            <span className="heading-highlight text-[#A855F7]">Structured Planning</span>
          </h2>
          <p className="text-[#9CA3AF] text-base leading-relaxed mb-4">
            Most software delays happen not because code is difficult to write, but because requirements, user roles, and edge cases were never clarified upfront.
          </p>
          <p className="text-[#9CA3AF] text-base leading-relaxed">
            From our Coimbatore studio, Xortican works directly with founders, clinics, institutes, and business teams to turn broad ideas into actionable technical roadmaps before development starts.
          </p>
        </Reveal>

        <StaggerGroup staggerDelay={0.1} className="lg:col-span-7 space-y-4">
          {STRATEGY_FOCUS.map((item) => (
            <StaggerItem key={item.code} direction="right">
              <div className="p-6 sm:p-7 bg-white border border-[#E8ECF3] rounded-2xl shadow-xs hover:border-[#0894CC]/40 hover:shadow-md transition-all flex items-start gap-5">
                <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold shrink-0 mt-0.5">
                  {item.code}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#202B45] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default StrategyOverview;
