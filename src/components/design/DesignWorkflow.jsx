import { Link } from 'react-router-dom';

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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Design Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              From Sketch to <span className="heading-highlight text-[#A855F7]">Design System</span>
            </h2>
          </div>

          <Link
            to="/methods/design-thinking"
            className="text-xs font-semibold text-[#A855F7] hover:text-[#9333EA]"
          >
            Read About Design Thinking →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESIGN_STEPS.map((item) => (
            <div
              key={item.step}
              className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all"
            >
              <span className="inline-flex w-10 h-10 rounded-xl bg-[#16243B] text-[#22D3EE] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#A855F7] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignWorkflow;
