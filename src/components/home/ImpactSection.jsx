import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const STATS = [
  { label: "Projects Delivered", value: "150+" },
  { label: "Client Retention", value: "98%" },
  { label: "Code Coverage", value: "95%" },
  { label: "Global Partners", value: "24" },
];

const ImpactSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-10 md:py-10 bg-[#050505] overflow-hidden">
      
      {/* 1. AMBIENT BACKGROUND GLOW (Very subtle to keep it professional) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute inset-0 bg-green-500/5 blur-[160px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          // 2. THE STEALTH CARD: Almost black, high blur, thin border
          className="relative bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-4xl p-8 md:p-20 overflow-hidden shadow-2xl"
        >
          {/* Top Edge Light Accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side: Content */}
            <div className="relative z-10">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-px w-8 bg-green-500/50" />
                <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                  Performance Metrics
                </span>
              </motion.div>

              <h3 className="text-white text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter mb-8">
                ENGINEERING <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-100 to-gray-500">
                  REAL IMPACT.
                </span>
              </h3>

              <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-sm">
                Our technical architecture is built for extreme scale, ensuring your 
                brand remains fast, secure, and resilient.
              </p>
              
              <button 
                onClick={() => navigate('/contact')} 
                className="group cursor-pointer relative px-10 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10">Start a Project</span>
                <div className="absolute inset-0 bg-green-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Right Side: Stats Grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:gap-20">
              {STATS.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (index * 0.1) }}
                  className="flex flex-col group"
                >
                  <h4 className="text-white text-5xl md:text-5xl font-black mb-3 tabular-nums tracking-tighter group-hover:text-green-500 transition-all duration-500">
                    {stat.value}
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-green-500 rounded-full group-hover:w-4 transition-all duration-500" />
                    <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest group-hover:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Large Stealth Watermark */}
          <div className="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/2 select-none pointer-events-none uppercase italic">
            XRTN
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Mesh Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-green-500/10 to-transparent" />
    </section>
  );
};

export default ImpactSection;