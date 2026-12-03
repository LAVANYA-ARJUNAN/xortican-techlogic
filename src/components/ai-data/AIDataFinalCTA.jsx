import { useNavigate } from 'react-router-dom';

const AIDataFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden">
      <div className="container relative z-10 text-center">
        <div className="border border-[#E8ECF3] bg-white rounded-3xl p-8 md:p-16 shadow-sm relative">
          <div className="mb-8">
            <p className="text-[#5279D9] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Final Inquiry · Ready
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-5">
              Ready To <span className="text-[#5279D9]">Automate?</span>
            </h2>
            <p className="max-w-lg mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-10">
              Transition from static data to dynamic intelligence. Let’s engineer your autonomous future.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white font-semibold text-sm rounded-full shadow-sm transition-all cursor-pointer"
            >
              Deploy Intelligence Model →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#EAF0FF] border border-[#E8ECF3] text-[#202B45] font-semibold text-sm rounded-full transition-all cursor-pointer"
            >
              Request Architecture Audit
            </button>
          </div>

          <div className="mt-12 pt-8 border-t border-[#E8ECF3] grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div>
              <p className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Node Location</p>
              <p className="text-[#202B45] text-xs font-bold">Coimbatore HQ</p>
            </div>
            <div>
              <p className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Uptime</p>
              <p className="text-[#5279D9] text-xs font-bold">99.99%</p>
            </div>
            <div>
              <p className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Encryption</p>
              <p className="text-[#202B45] text-xs font-bold">AES 256</p>
            </div>
            <div>
              <p className="text-[#667085] text-[10px] font-semibold uppercase tracking-wider">Version</p>
              <p className="text-[#5279D9] text-xs font-bold">v3.0.4 Stable</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDataFinalCTA;
