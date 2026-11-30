import React from 'react';

const EngineeringCTA = () => {
  return (
    <section className="relative py-12 md:py-22 bg-black overflow-hidden border-t border-white/5">
      {/* Background Decorative Element - green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-green-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-8 lg:px-0 relative z-10 text-center">
        {/* Terminal Header Style */}
        <div className="inline-flex items-center gap-3 mb-10 px-6 py-2 border border-green-600/30 bg-green-600/5 backdrop-blur-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-green-400 font-mono text-[10px] tracking-[0.4em] uppercase">
            Build_Status: Compiled_Successfully
          </p>
        </div>

        <h1 className=" lg:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-10">
          Ready For <br /> <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600">Production?</span>
        </h1>

        <p className="max-w-xl mx-auto text-gray-500 text-xs md:text-sm uppercase tracking-[0.3em] leading-loose mb-14">
          Transition from greenprint to high-performance reality. <br />
          Our engineers are standing by to scale your vision.
        </p>

        {/* The Action Button */}
        <div className="flex justify-center px-4">
          <a 
            href="/contact" 
            className="group relative inline-flex items-center justify-center w-full sm:w-auto px-12 py-6 overflow-hidden border border-white/20 transition-all duration-300 hover:border-green-600"
          >
            {/* Rapid Background Slide */}
            <div className="absolute inset-0 w-0 bg-green-600 transition-all duration-400 ease-out group-hover:w-full"></div>
            
            <span className="relative text-white font-black uppercase tracking-[0.3em] text-xs md:text-sm group-hover:text-white transition-colors">
              Deploy Your Project
            </span>
            
            <svg 
              className="relative ml-4 w-5 h-5 text-white transform group-hover:translate-x-2 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-24 flex justify-center items-center gap-10 opacity-20">
          <div className="text-[9px] text-white font-mono uppercase tracking-[0.5em]">System_Secure</div>
          <div className="w-px h-4 bg-white/50"></div>
          <div className="text-[9px] text-white font-mono uppercase tracking-[0.5em]">Node_Connected</div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringCTA;