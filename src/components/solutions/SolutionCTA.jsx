import { useNavigate } from 'react-router-dom';

const SolutionCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
            Ready to Build?
          </span>

          <h2 className="font-bold text-[#202B45] mb-6 leading-tight text-3xl md:text-5xl">
            Let&apos;s Architect Your{' '}
            <span className="text-[#5279D9]">Future Version</span>
          </h2>

          <p className="text-[#667085] mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re scaling for millions of users or automating complex internal workflows, we have the engineering expertise to make it reality.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
            >
              Start a Project →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors"
            >
              Speak with an Architect
            </button>
          </div>

          <div className="mt-14 pt-8 border-t border-[#E8ECF3] grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <p className="text-2xl font-bold text-[#5279D9]">99.9%</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Uptime Design</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#5279D9]">24/7</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Expert Support</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-2xl font-bold text-[#5279D9]">100+</p>
              <p className="text-xs text-[#667085] uppercase tracking-wider mt-1">Global Deployments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionCTA;
