import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const TechCapabilities = () => {
  const stack = [
    { name: 'React / Next.js', type: 'Frontend Core' },
    { name: 'Node.js', type: 'Runtime Environment' },
    { name: 'FastAPI / Python', type: 'AI & Logic' },
    { name: 'MongoDB', type: 'Data Architecture' },
    { name: 'GSAP', type: 'Motion Systems' },
    { name: 'Tailwind', type: 'UI Framework' },
  ];

  return (
    <section className="bg-[#120D24] py-14 md:py-24 border-y border-white/10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side: Description */}
          <Reveal direction="left" className="w-full md:w-1/3">
            <p className="text-xs font-bold tracking-[0.2em] text-[#0894CC] uppercase mb-3">
              Technology Foundation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              The Xortican <span className="heading-highlight text-[#A855F7]">Stack.</span>
            </h2>
            <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed">
              Strategy is only as good as the tools used to build it. We leverage modern,
              high-performance frameworks to ensure your architecture is future-proof.
            </p>
          </Reveal>

          {/* Right Side: Tech Pills */}
          <StaggerGroup staggerDelay={0.08} className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stack.map((tech, i) => (
              <StaggerItem key={i} direction="scale">
                <div className="px-6 py-5 rounded-2xl border border-[#E8ECF3] bg-[#F7F9FC] hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-md transition-all duration-300">
                  <p className="text-[#0894CC] text-xs font-semibold uppercase tracking-wider mb-1">
                    {tech.type}
                  </p>
                  <p className="text-[#202B45] font-bold text-sm">{tech.name}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default TechCapabilities;
