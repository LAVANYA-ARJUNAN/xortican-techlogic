import React from 'react';
import { useNavigate } from 'react-router-dom';

const AIDataFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-12 md:py-22 bg-black overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-green-600/3 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-8 lg:px-0 relative z-10 text-center">
        
        {/* Terminal Header */}
        <div className="max-w-4xl mx-auto border border-white/10 bg-[#080808] p-12 md:p-24 relative">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-4 left-4 flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
          </div>
          
          <div className="mb-10">
            <p className="text-green-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-4">Final_Inquiry.Status_Pending</p>
            <h2 className="font-black text-white uppercase tracking-tighter leading-tight mb-8">
              Ready To <br /> 
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-green-600">
                Automate?
              </span>
            </h2>
            <p className="max-w-lg mx-auto text-gray-500 text-xs md:text-sm leading-loose tracking-[0.3em] uppercase mb-16">
              Transition from static data to dynamic intelligence. Let's engineer your autonomous future.
            </p>
          </div>

          {/* Large Action Button */}
          <div className="flex flex-col items-center gap-6">
            <button 
              onClick={() => navigate("/contact")}
              className="group relative cursor-pointer w-full md:w-auto px-16 py-6 bg-green-600 text-white font-black uppercase tracking-[0.4em] text-xs transition-all duration-500 hover:bg-green-500 hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(79,70,229,0.3)]"
            >
              Deploy Intelligence Model →
            </button>
            
            <button 
              onClick={() => navigate("/contact")}
              className="text-gray-600 hover:text-green-400 font-mono text-[10px] uppercase tracking-widest transition-colors"
            >
              Request_Architecture_Audit
            </button>
          </div>

          {/* Bottom Data Stream (Decorative) */}
          <div className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-30">
            <div className="text-left">
              <p className="text-white text-[9px] font-mono">NODE_LOCATION</p>
              <p className="text-green-400 text-[9px] font-mono">COIMBATORE_HQ</p>
            </div>
            <div className="text-left">
              <p className="text-white text-[9px] font-mono">UPTIME</p>
              <p className="text-green-400 text-[9px] font-mono">99.99%</p>
            </div>
            <div className="text-left">
              <p className="text-white text-[9px] font-mono">ENCRYPTION</p>
              <p className="text-green-400 text-[9px] font-mono">AES_256</p>
            </div>
            <div className="text-left">
              <p className="text-white text-[9px] font-mono">VERSION</p>
              <p className="text-green-400 text-[9px] font-mono">V3.0.4_STABLE</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDataFinalCTA;