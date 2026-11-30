import React from 'react';
import { useNavigate } from 'react-router-dom';

const SolutionCTA = () => {
    const navigate = useNavigate();

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* 1. Background Tech Grid Decor */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(34, 197, 94, 0.2) 1px, transparent 0)`,
          backgroundSize: '40px 40px' 
        }}
      ></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="relative group">
          {/* 2. The Glowing Border Effect */}
          <div className="absolute -inset-1 bg-linear-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative bg-black border border-white/10 rounded-2xl p-8 md:p-16 text-center">
            <p className="text-sm font-bold tracking-[0.4em] text-green-500 uppercase mb-6">
              Ready to build?   
            </p>
             
            <h3 className="font-black text-white mb-8 leading-tight">
              LET'S ARCHITECT YOUR <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 italic">
                FUTURE VERSION
              </span>
            </h3>

            <p className="text-gray-400  mb-12 max-w-2xl mx-auto leading-relaxed">
              Whether you're scaling for millions of users or automating complex internal workflows, we have the engineering expertise to make it reality.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Primary Call to Action */}
              <button onClick={()=> navigate('/contact')} className="w-full sm:w-auto sm:px-6 md:px-10 cursor-pointer py-3.5 bg-green-500 text-black font-black uppercase tracking-tighter rounded-sm hover:bg-white transition-all hover:scale-105 duration-300">
                Start a Project
              </button>
              
              {/* Secondary Contact */}
              <button onClick={()=> navigate('/contact')} className="w-full sm:w-auto cursor-pointer text-white font-bold flex items-center gap-2 group">
                <span className="border-b border-white/20 group-hover:border-green-500 transition-colors">
                  Speak with an Architect
                </span>
                <span className="text-green-500 group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>

            {/* 3. Subtle "Stats" line to build trust */}
            <div className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <p className="lg:text-2xl font-black text-white">99.9%</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Uptime Design</p>
              </div>
              <div>
                <p className="lg:text-2xl font-black text-white">24/7</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Expert Support</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="lg:text-2xl font-black text-white">100+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Global Deployments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionCTA;