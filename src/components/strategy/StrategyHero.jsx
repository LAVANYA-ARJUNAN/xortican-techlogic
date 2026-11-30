import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from "../../assets/strategy/main-hero.jpg"


const StrategyHero = () => {
    const navigate = useNavigate();

  return (
    <section className="relative h-[95vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0">
        <img src={Hero} className='w-full h-full object-cover object-center ' alt="" />
        {/* Dark Overlay - Matches your professional dark mode theme */}
        <div className="absolute inset-0 bg-black/65"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 lg:px-0 text-center">
        {/* Small Tagline - Matching your clean UI architecture */}
        <p className="text-green-500 font-medium tracking-[0.3em] uppercase text-sm mb-4">
          Strategic Framework
        </p>

        {/* Main Heading - Uppercase and Bold to match Home/About */}
        <h1 className=" lg:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-8">
          Defining The <br /> 
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-gray-500">
            Digital Edge
          </span>
        </h1>
        
        {/* Subtext - Clean and professional */}
        <p className="max-w-2xl mx-auto text-gray-400 text-base md:text-lg uppercase tracking-widest leading-relaxed mb-12">
          Architecting scalable solutions with <br className="hidden md:block" /> 
          precision engineering and market logic.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4 md:px-0">
          <button className="w-full cursor-pointer sm:w-auto px-10 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-green-600 hover:text-white transition-all duration-500">
            View Methodology
          </button>
          
          <button 
            onClick={() => navigate("/contact")} 
            className="w-full sm:w-auto cursor-pointer px-10 py-4 border border-white/30 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-white transition-all duration-500 backdrop-blur-sm"
          >
            Contact Expert
          </button>
        </div>
      </div>

      {/* Bottom Mask - Blends video into the next section */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-black to-transparent z-10"></div>
    </section>
  );
};

export default StrategyHero;