import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const DesignPhilosophy = () => {
  return (
    <section className="bg-[#0B0816] py-16 md:py-24 relative overflow-hidden border-b border-white/10">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Reveal direction="down" distance={16} duration={0.5}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Design Philosophy</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Where Visual Clarity Meets{' '}
              <span className="text-[#A855F7]">Everyday Usability</span>
            </h2>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.14} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StaggerItem direction="left" className="h-full">
            <div className="bg-[#120D24] border border-white/10 rounded-2xl p-8 md:p-12 shadow-xs h-full xrt-card-hover">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-semibold tracking-wider uppercase mb-5">
                Purposeful Hierarchy
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 leading-tight">
                Clarity Over <span className="text-[#A855F7]">Clutter</span>
              </h3>
              <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-6">
                Every heading, button, form input, and card spacing is chosen so visitors immediately understand what to read and what action to take—without visual noise or distraction.
              </p>
              <div className="flex gap-2.5">
                <div className="h-1 w-12 bg-[#A855F7] rounded-full" />
                <div className="h-1 w-4 bg-[#2D1B4E] rounded-full" />
                <div className="h-1 w-4 bg-[#2D1B4E] rounded-full" />
              </div>
            </div>
          </StaggerItem>

          <StaggerItem direction="right" className="h-full">
            <div className="bg-[#120D24] border border-white/10 rounded-2xl p-8 md:p-12 shadow-xs h-full xrt-card-hover">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-semibold tracking-wider uppercase mb-5">
                Design-to-Code Fidelity
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 leading-tight">
                Built for Real <span className="text-[#A855F7]">Developers</span>
              </h3>
              <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-6">
                Our Figma libraries mirror clean grid rules, reusable tokens, and explicit hover, loading, empty, and error states so React and CSS implementation matches design intent smoothly.
              </p>
              <div className="flex gap-2.5">
                <div className="h-1 w-4 bg-[#2D1B4E] rounded-full" />
                <div className="h-1 w-4 bg-[#2D1B4E] rounded-full" />
                <div className="h-1 w-12 bg-[#22D3EE] rounded-full" />
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
};

export default DesignPhilosophy;
