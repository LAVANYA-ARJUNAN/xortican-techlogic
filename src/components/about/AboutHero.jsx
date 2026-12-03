import React from 'react';
import Hero from "../../assets/strategy/about-hero.jpg"

const AboutHero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0a0a]">
      
{/* Background Image */}
<div className="absolute inset-0 z-0">
  <img
    src={Hero}
    alt="About Background"
    className="w-full h-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>
</div>
      {/* Professional Overlays */}
      <div className="absolute z-10 inset-0 bg-radial-at-t from-transparent via-[#0a0a0a]/70 to-[#0a0a0a]"></div>
      <div className="absolute z-10 inset-0 bg-linear-to-b from-[#0a0a0a]/30 via-transparent to-[#0a0a0a]"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 py-12 lg:px-0 w-full">
        <div className="flex flex-col items-center text-center">
          
          {/* Label Section */}
          <div className="flex items-center justify-center gap-4 mb-8 group">
            <div className="h-0.5 bg-green-500 w-12"></div>
            <span className="text-green-400 text-sm font-bold uppercase tracking-[0.4em]">
              Our Identity
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight md:tracking-wide uppercase italic">
            ARCHITECTS OF <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-green-400 to-emerald-500">
              DIGITAL IMPACT
            </span>
          </h1>

          {/* Tagline */}
          <p className="mt-8 md:mt-10 text-white text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            At Xortican, we don't just build software. We engineer competitive advantages. 
            From frontend precision to scalable architectures, we bridge the gap between 
            complex challenges and elegant solutions.
          </p>

          {/* Stats Bar */}
          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-24 border-t border-white/10 pt-12 w-full max-w-4xl mx-auto">
            {[
              { val: "2026", label: "Founded" },
              { val: "100%", label: "Commitment" },
              { val: "GLOBAL", label: "Reach" }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="flex flex-col items-center group cursor-default hover:-translate-y-1 transition-transform duration-500"
              >
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tighter italic group-hover:text-green-400 transition-colors duration-500">
                  {stat.val}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-green-500 font-bold mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="relative w-px h-24 bg-linear-to-b from-green-500 to-transparent">
          {/* Static dot (or use a simple CSS keyframe if you want to keep just this motion) */}
          <div className="absolute top-0 -left-0.5 w-1.5 h-1.5 bg-green-400 rounded-full blur-sm shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;