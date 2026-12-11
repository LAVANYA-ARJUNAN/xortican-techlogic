import { useNavigate } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const SolutionCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
          <Reveal direction="down">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#D96E1E] text-xs font-bold uppercase tracking-widest mb-6">
              Ready to Build?
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <h2 className="font-bold text-[#202B45] mb-6 leading-tight text-3xl md:text-5xl">
              Let&apos;s Architect Your{' '}
              <span className="text-[#0894CC]">Future Version</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] mb-10 max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re scaling for millions of users or automating complex internal workflows, we have the engineering expertise to make it reality.
            </p>
          </Reveal>

          <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
            >
              Start a Project →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors"
            >
              Speak with an Architect
            </button>
          </Reveal>

          <Reveal direction="up" delay={0.22} className="mt-14 pt-8 border-t border-[#E8ECF3] grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <p className="text-2xl font-bold text-[#0894CC]">99.9%</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Uptime Design</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0894CC]">24/7</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Expert Support</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-2xl font-bold text-[#0894CC]">100+</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Global Deployments</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default SolutionCTA;
