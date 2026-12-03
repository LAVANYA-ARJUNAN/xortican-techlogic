import { useNavigate } from 'react-router-dom';

const DesignFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="container relative z-10">
        <div className="border border-[#E8ECF3] bg-[#F7F9FC] rounded-3xl p-8 md:p-16 text-center shadow-sm relative">
          {/* Status Header */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#EAF0FF] border border-[#5279D9]/25 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5279D9] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5279D9]" />
              </span>
              <p className="text-[#5279D9] text-xs font-bold tracking-[0.2em] uppercase">
                Ready For Deployment
              </p>
            </div>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
            Elevate Your <span className="text-[#5279D9]">Interface Logic.</span>
          </h2>

          <p className="max-w-xl mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-10">
            Does your current design reflect the power of your engineering?
            Let’s bridge the gap between function and aesthetic.
          </p>

          {/* Final Button Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white font-semibold text-sm rounded-full shadow-sm transition-all cursor-pointer"
            >
              Start Design Audit →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#EAF0FF] border border-[#E8ECF3] text-[#202B45] font-semibold text-sm rounded-full transition-all cursor-pointer"
            >
              Consult Expert
            </button>
          </div>

          {/* Metadata Footer */}
          <div className="mt-12 pt-8 border-t border-[#E8ECF3] flex flex-wrap justify-center gap-x-10 gap-y-4">
            <div className="flex flex-col items-center">
              <span className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Protocol</span>
              <span className="text-[#202B45] text-xs font-bold">AES 256 Visual</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">UX Score</span>
              <span className="text-[#5279D9] text-xs font-bold">9.8 Optimized</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Framework</span>
              <span className="text-[#202B45] text-xs font-bold">XRT Core v3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignFinalCTA;
