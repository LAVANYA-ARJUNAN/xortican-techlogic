import { motion } from 'framer-motion';

const CareerCTA = ({ onGeneralApply }) => {
  return (
    <section className="relative py-16 md:py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Ambient Background Glow matching ImpactSection */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl pointer-events-none">
        <div className="absolute inset-0 bg-green-500/5 blur-[160px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        {/* Stealth Glass Card matching ImpactSection */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-4xl p-8 md:p-20 overflow-hidden shadow-2xl text-center"
        >
          {/* Top Edge Light Accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 bg-green-500/50" />
              <span className="text-green-500 text-xs font-bold uppercase tracking-[0.4em]">
                Speculative Inquiries
              </span>
              <div className="h-px w-8 bg-green-500/50" />
            </motion.div>

            <h3 className="text-white text-3xl md:text-5xl font-black leading-tight uppercase tracking-tighter mb-6 max-w-4xl">
              DON’T SEE YOUR ROLE? <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
                PITCH US YOUR VISION.
              </span>
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
              We are always looking for sharp problem-solvers, systems architects, and product builders. If you believe you belong at Xortican, introduce yourself.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
              {/* White to Green Slide-up Button matching ImpactSection */}
              <button
                onClick={onGeneralApply}
                className="group cursor-pointer relative px-10 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10">Pitch Your Profile</span>
                <div className="absolute inset-0 bg-green-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              {/* Secondary Outline Button matching HomeHero */}
              <a
                href="mailto:contact@xorticantechnologies.com?subject=Speculative%20Career%20Inquiry%20-%20Xortican"
                className="group relative px-10 py-4 bg-transparent text-white font-bold text-xs uppercase tracking-widest border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden"
              >
                <span className="relative z-10">Email Talent Leads</span>
                <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0" />
                <span className="absolute inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Email Talent Leads
                </span>
              </a>
            </div>
          </div>

          {/* Large Stealth Watermark matching ImpactSection */}
          <div className="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/2 select-none pointer-events-none uppercase italic">
            XRTN
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Mesh Gradient matching ImpactSection */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-green-500/10 to-transparent" />
    </section>
  );
};

export default CareerCTA;
