import { Link } from 'react-router-dom';
import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';

const STACK_GROUPS = [
  { group: 'Frontend', tools: 'React · Next.js · TypeScript · Tailwind CSS · Vite' },
  { group: 'Backend & APIs', tools: 'Node.js · Express · Python · FastAPI · REST' },
  { group: 'Databases', tools: 'PostgreSQL · MongoDB · Redis' },
  { group: 'Mobile & Cloud', tools: 'React Native · Flutter · AWS · Docker · GitHub Actions' },
];

const WORKFLOW_STEPS = [
  { step: '01', title: 'Technical Scoping', desc: 'Confirm data models, endpoints, and sprint milestones.' },
  { step: '02', title: 'Sprint Development', desc: 'Build integrated frontend and API features in weekly demos.' },
  { step: '03', title: 'QA & Code Review', desc: 'Peer code review, automated checks, and multi-device testing.' },
  { step: '04', title: 'Deploy & Handover', desc: 'Containerized release, environment setup, and clear docs.' },
];

const EngineeringStack = () => {
  return (
    <section className="bg-[#120D24] py-16 md:py-24 border-b border-white/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
          <Reveal direction="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Technologies &amp; Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
              Proven Stack, <span className="heading-highlight text-[#A855F7]">Agile Execution</span>
            </h2>
            <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-6">
              We build with widely supported technologies so your internal or future teams can maintain and extend the software comfortably.
            </p>
            <Link
              to="/methods/agile-delivery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7] hover:text-[#9333EA]"
            >
              See How We Use Agile Delivery →
            </Link>
          </Reveal>

          <StaggerGroup staggerDelay={0.09} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STACK_GROUPS.map((item) => (
              <StaggerItem key={item.group} direction="scale" className="h-full">
                <div className="p-6 rounded-2xl border border-[#E8ECF3] bg-[#F7F9FC] hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/50 transition-all h-full">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0894CC] block mb-2">
                    {item.group}
                  </span>
                  <p className="text-sm font-semibold text-[#202B45] leading-relaxed">{item.tools}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* 4-Step Engineering Workflow */}
        <div className="relative pt-10 border-t border-[#E8ECF3]">
          <TimelineProgressLine className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0" />
          <StaggerGroup staggerDelay={0.1} className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <StaggerItem key={item.step} direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                <div className="p-6 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/40 transition-all h-full">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold mb-3">
                    Step {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#202B45] mb-1.5">{item.title}</h3>
                  <p className="text-xs text-[#667085] leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default EngineeringStack;
