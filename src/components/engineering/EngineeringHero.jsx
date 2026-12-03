import React from 'react';
import Hero from "../../assets/strategy/services-hero.jpg"

const EngineeringHero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video Container */}
          <div className="absolute inset-0 z-0">
            <img src={Hero} className='w-full h-full object-cover object-center' alt="" />
            {/* Dark Overlay - Matches your professional dark mode theme */}
            <div className="absolute inset-0 bg-black/65"></div>
          </div>

      {/* Centered Content Container */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 lg:px-0 text-center">
        
        {/* Technical Status Tag */}
        <div className="inline-flex items-center gap-3 mb-8 px-4 py-1.5 border border-white/10 bg-white/5 backdrop-blur-md rounded-full">
          <div className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
          </div>
          <p className="text-green-500 font-mono text-[10px] tracking-[0.4em] uppercase">
            Dev.Environment_Active
          </p>
        </div>

        {/* Main Heading */}
        <h1 className=" lg:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-8">
          Architecting <br /> 
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-gray-500">
            Digital Power
          </span>
        </h1>
        
        {/* Subtext */}
        <p className="max-w-xl mx-auto text-gray-400 text-sm md:text-base uppercase tracking-[0.3em] leading-relaxed mb-12">
          High-performance MERN engineering <br className="hidden md:block" /> 
          built for global scalability and speed.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
          <button className="w-full sm:w-auto px-10 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-green-600 hover:text-white transition-all duration-500">
            System Stack
          </button>
          
          <button className="w-full sm:w-auto px-10 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-white transition-all duration-500 backdrop-blur-sm">
            Core Logic
          </button>
        </div>
      </div>

      {/* Bottom Technical Bar */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-end z-10">
        <div className="hidden md:block border-l border-green-600 pl-4">
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Build Version</p>
          <p className="text-[10px] text-white font-mono uppercase tracking-widest">v2.4.0_Stable</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Deployment Region</p>
          <p className="text-[10px] text-white font-mono uppercase tracking-widest">International_Node</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-black to-transparent z-0"></div>
    </section>
  );
};

export default EngineeringHero;