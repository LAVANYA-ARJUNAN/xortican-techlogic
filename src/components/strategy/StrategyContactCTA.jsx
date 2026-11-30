import React from 'react';

const StrategyContactCTA = () => {
  return (
    <section className="relative  overflow-hidden bg-black">
      {/* Background Glow - Matches your Xortican accent colors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-green-600/20 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Decorative line */}
        <div className="w-px h-24 bg-linear-to-b from-transparent via-green-600 to-green-600 mx-auto mb-10"></div>

        <p className="text-green-500 font-mono text-xs tracking-[0.5em] uppercase mb-6">
          Ready to Initiate?
        </p>

        <h1 className=" lg:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-12">
          Your Vision. <br /> 
          <span className="text-gray-600 hover:text-white transition-colors duration-700 cursor-default">Our Execution.</span>
        </h1>

        <p className="max-w-xl mx-auto text-gray-400 text-sm md:text-base uppercase tracking-[0.2em] leading-relaxed mb-12">
          Transform your technical roadmap into a market-leading reality. 
          Let’s architect your next move together.
        </p>

        {/* The Main Contact Link */}
<div className="flex justify-center px-6 md:px-8 lg:px-0">
  <a 
    href="/contact" 
    className="group relative inline-flex items-center justify-center w-full sm:w-auto px-12 py-6 overflow-hidden border border-white/20 transition-all duration-300 hover:border-green-500"
  >
    {/* Rapid Background Slide - Fixed the 400s to 400ms */}
    <div className="absolute inset-0 w-0 bg-green-600 transition-all duration-400 ease-out group-hover:w-full"></div>
    
    <span className="relative text-white font-black uppercase tracking-[0.3em] text-xs md:text-sm group-hover:text-white transition-colors">
      Initiate Connection
    </span>
    
    {/* Arrow Icon with snappy translation */}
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

        {/* Technical Footer Detail */}
        <div className="mt-20 opacity-20 flex justify-center items-center gap-8">
          <span className="text-[10px] text-white font-mono uppercase tracking-widest">Global Ops // 2026</span>
          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
          <span className="text-[10px] text-white font-mono uppercase tracking-widest">Encrypted Connection</span>
        </div>
      </div>
    </section>
  );
};

export default StrategyContactCTA;