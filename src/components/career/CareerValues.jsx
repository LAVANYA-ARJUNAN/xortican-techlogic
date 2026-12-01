import { culturePillars } from '../../data/careersData';
import { Terminal } from 'lucide-react';

const CareerValues = () => {
  return (
    <section id="culture" className="relative py-20 md:py-28 bg-[#0a0a0a] overflow-hidden border-t border-white/5">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-green-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 bg-green-500 w-10" />
              <span className="text-green-400 text-xs font-bold uppercase tracking-[0.4em]">
                Culture & Ethos
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight">
              BUILT FOR BUILDERS. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-200 via-green-400 to-emerald-500">
                DRIVEN BY PRECISION.
              </span>
            </h2>
          </div>

          <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed md:border-l md:border-white/10 md:pl-8">
            We discarded legacy corporate bureaucracy to create an engineering sanctuary where exceptional talent has the space, resources, and trust to do the best work of their lives.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {culturePillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative p-8 md:p-10 bg-white/[0.02] border border-white/10 rounded-sm hover:border-green-500/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-green-500/30 group-hover:border-green-500 transition-colors" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-green-500/30 group-hover:border-green-500 transition-colors" />

              {/* Number & Tag */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-green-500 font-mono text-2xl md:text-3xl font-black tracking-tighter">
                  //{pillar.number}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 group-hover:text-green-400 transition-colors">
                  System.Standard
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-xs font-semibold text-green-400 uppercase tracking-widest mb-4">
                {pillar.subtitle}
              </p>

              {/* Description */}
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
                {pillar.description}
              </p>

              {/* Faded Background Accent on Hover */}
              <div className="absolute -bottom-10 -right-6 text-7xl font-black text-white/[0.02] group-hover:text-green-500/[0.05] transition-colors pointer-events-none select-none">
                {pillar.number}
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Manifesto Strip */}
        <div className="mt-16 p-8 md:p-12 border border-white/10 bg-linear-to-r from-black via-[#0d0d0d] to-black rounded-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-sm shrink-0">
              <Terminal size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider mb-1">
                The Xortican Engineering Standard
              </h4>
              <p className="text-gray-400 text-sm max-w-2xl leading-relaxed">
                "We measure our success not by lines of code written, but by the tangible speed, reliability, and beauty delivered to millions of end-users."
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <div className="text-right hidden sm:block">
              <span className="text-xs font-mono uppercase tracking-widest text-gray-500 block">Repository Branch</span>
              <span className="text-xs font-mono font-bold text-green-400">v2.4.0 // Production Ready</span>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CareerValues;
