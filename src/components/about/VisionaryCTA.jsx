import React from 'react';
import { useNavigate } from 'react-router-dom';

const VisionaryCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-10 bg-[#0a0a0a] overflow-hidden">
      {/* Top Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        <div className="relative border border-white/5 bg-white/1 p-12 md:p-24 overflow-hidden rounded-sm">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-green-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-green-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-green-500 font-mono text-xs uppercase mb-10 block tracking-[0.6em]">
              The Xortican Philosophy
            </span>

            <h1 className="text-4xl md:text-6xl lg:text-4xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl uppercase italic">
              WE DON'T JUST PREDICT THE FUTURE. <br />
              <span className="italic font-light text-gray-500">WE ENGINEER IT.</span>
            </h1>

            <p className="mt-10 text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
              Ready to redefine your digital presence with a team that values 
              precision as much as you do? Let’s start the next chapter together.
            </p>

            <div className="mt-16 flex flex-col sm:flex-row gap-6 items-center">
              <button 
                onClick={() => navigate('/contact')} 
                className="relative cursor-pointer group px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">Start a Project</span>
                <div className="absolute inset-0 bg-green-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>

              <button 
                onClick={() => navigate('/')} 
                className="text-white cursor-pointer font-bold uppercase tracking-widest text-xs border-b border-white/20 pb-2 hover:border-green-500 transition-all duration-300"
              >
                View our works
              </button>
            </div>
          </div>

          {/* Large Faded Background Text */}
          <div className="absolute -bottom-10 -right-10 text-[10rem] md:text-[15rem] font-black text-white opacity-[0.03] select-none pointer-events-none uppercase italic">
            XRTN
          </div>
        </div>

        {/* Final Footer Spacer */}
        <div className="mt-12 md:mt-24 flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-10 gap-8">
          <div className="flex gap-8">
            {['LinkedIn', 'Twitter / X', 'Instagram'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="text-gray-600 hover:text-green-400 text-[10px] font-bold uppercase tracking-widest transition-all duration-300"
              >
                {social}
              </a>
            ))}
          </div>
          <p className="text-gray-700 text-[10px] uppercase tracking-[0.4em] text-center md:text-left">
            Precision Engineering for the Digital Age // 2026
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionaryCTA;