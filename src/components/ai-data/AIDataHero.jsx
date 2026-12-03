import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from "../../assets/strategy/services-hero.jpg"

const AIDataHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video Container */}
          <div className="absolute inset-0 z-0">
            <img src={Hero} className='w-full h-full object-cover object-center' alt="" />
            {/* Dark Overlay - Matches your professional dark mode theme */}
            <div className="absolute inset-0 bg-black/65"></div>
          </div>

      {/* Centered Content Container */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        
        {/* AI Status Tag */}
<div className="inline-flex items-center gap-2 mb-6 md:mb-8 px-3 md:px-6 py-1 md:py-1.5 border border-green-500/20 bg-green-500/5 backdrop-blur-md rounded-full">
  {/* The Pulse Dot */}
  <div className="flex h-1.5 w-1.5 relative shrink-0">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-600"></span>
  </div>

  {/* Optimized Text for Mobile */}
  <p className="text-green-400 font-mono text-[7px] md:text-[9px] tracking-[0.2em] md:tracking-[0.5em] uppercase whitespace-nowrap">
    Intelligence.System_Initialized
  </p>
</div>
        {/* Main Heading - Sharp and Modern */}
        <h1 className=" lg:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-8">
          Predictive <br /> 
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-white to-green-500/50">
            Intelligence.
          </span>
        </h1>
        
        {/* Centered Subtext */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base uppercase tracking-[0.4em] leading-relaxed mb-12">
          Transforming raw datasets into <br className="hidden md:block" /> 
          autonomous decision-making architectures.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
          <button className="w-full cursor-pointer sm:w-auto px-12 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-green-600 hover:text-white transition-all duration-500">
            View Analytics
          </button>
          
          <button 
            onClick={() => navigate("/contact")}
            className="w-full sm:w-auto cursor-pointer px-12 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-green-500 hover:text-green-500 transition-all duration-500 backdrop-blur-sm"
          >
            Train My Data
          </button>
        </div>
      </div>

      {/* Bottom Technical Bar - Logic Specs */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-end z-10 border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="hidden md:block">
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Neural Latency</p>
          <p className="text-[10px] text-green-400 font-mono uppercase tracking-widest">0.0042ms_Standard</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Data Flow</p>
          <p className="text-[10px] text-green-400 font-mono uppercase tracking-widest">Global_Ingestion_Active</p>
        </div>
      </div>

      {/* Bottom Mask */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-linear-to-t from-black to-transparent z-0"></div>
    </section>
  );
};

export default AIDataHero;