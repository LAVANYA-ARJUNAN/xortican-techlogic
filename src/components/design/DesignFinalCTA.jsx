import React from 'react';
import { useNavigate } from 'react-router-dom';

const DesignFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-12 md:py-22 bg-[#050505] overflow-hidden border-t border-white/5">
      

      <div className="container mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        <div className="max-w-5xl mx-auto border border-white/5 bg-white/1 backdrop-blur-md p-12 md:p-24 text-center relative">
          
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-emerald-500/40"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-emerald-500/40"></div>

          {/* Status Header */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <p className="text-emerald-500 font-mono text-[9px] tracking-[0.5em] uppercase">Ready_For_Deployment</p>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className=" font-black text-white uppercase tracking-tighter leading-none mb-8">
            Elevate Your <br /> 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-emerald-400 to-emerald-600">
              Interface Logic.
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-gray-500 text-xs md:text-sm uppercase tracking-[0.3em] leading-loose mb-16">
            Does your current design reflect the power of your engineering? <br />
            Let’s bridge the gap between function and aesthetic.
          </p>

          {/* Final Button Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => navigate("/contact")}
              className="group relative w-full cursor-pointer sm:w-auto px-12 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-emerald-500 hover:text-white transition-all duration-500"
            >
              Start Design Audit
            </button>
            
            <button 
              onClick={() => navigate("/contact")}
              className="group w-full sm:w-auto cursor-pointer px-12 py-6 border border-white/20 text-white font-black uppercase tracking-[0.3em] text-xs hover:border-emerald-500 hover:text-emerald-500 transition-all duration-500"
            >
              Consult Expert
            </button>
          </div>

          {/* Technical System Status Footer */}
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-x-12 gap-y-4">
            <div className="flex flex-col items-center">
              <span className="text-gray-600 font-mono text-[8px] uppercase tracking-widest">Protocol</span>
              <span className="text-white font-mono text-[10px] uppercase">AES_256_Visual</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-gray-600 font-mono text-[8px] uppercase tracking-widest">UX_Score</span>
              <span className="text-white font-mono text-[10px] uppercase">9.8_OPTIMIZED</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-gray-600 font-mono text-[8px] uppercase tracking-widest">Framework</span>
              <span className="text-white font-mono text-[10px] uppercase">XRT_CORE_V3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignFinalCTA;