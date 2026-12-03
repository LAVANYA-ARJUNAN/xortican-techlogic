import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from "../../assets/strategy/services-hero.jpg"

const DesignHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0">
        <img src={Hero} className='w-full h-full object-cover object-center' alt="" />
        {/* Dark Overlay - Matches your professional dark mode theme */}
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-8 lg:px-0 text-center">
        
        <div className="inline-flex items-center gap-3 mb-8 px-4 py-1.5 border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md rounded-full">
          <div className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </div>
          <p className="text-emerald-500 font-mono text-[9px] tracking-[0.5em] uppercase">
            Visual_System.Loaded
          </p>
        </div>

        <h1 className=" lg:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-8">
          Human <br /> 
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white via-white to-emerald-500/50">
            Centric.
          </span>
        </h1>
        
        <p className="max-w-xl mx-auto text-gray-400 text-sm md:text-base uppercase tracking-[0.4em] leading-relaxed mb-12">
          Merging aesthetic precision <br className="hidden md:block" /> 
          with intuitive interface logic.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
          <button className="w-full cursor-pointer sm:w-auto px-12 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-emerald-500 hover:text-white transition-all duration-500">
            Our Portfolio
          </button>
          
          <button 
            onClick={() => navigate("/contact")}
            className="w-full sm:w-auto px-12 cursor-pointer py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-emerald-500 hover:text-emerald-500 transition-all duration-500 backdrop-blur-sm"
          >
            Start Project
          </button>
        </div>
      </div>

      {/* Decorative Design Elements (Aesthetic Corners) */}
      <div className="absolute top-10 left-10 hidden md:block opacity-20">
        <div className="w-20 h-px bg-white mb-2"></div>
        <div className="w-10 h-px bg-white"></div>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden md:block opacity-20 text-right">
        <p className="text-[9px] text-white font-mono uppercase tracking-widest">Aesthetic Framework v3.0</p>
        <p className="text-[9px] text-white font-mono uppercase tracking-widest">Coimbatore // HQ</p>
      </div>

      {/* Deep Bottom Mask */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-linear-to-t from-[#050505] to-transparent z-0"></div>
    </section>
  );
};

export default DesignHero;