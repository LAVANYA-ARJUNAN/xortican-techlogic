const CareerCTA = ({ onGeneralApply }) => {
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
              Speculative Inquiries
            </span>

            <h1 className="text-4xl md:text-6xl lg:text-4xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl uppercase italic">
              DON’T SEE YOUR ROLE? <br />
              <span className="italic font-light text-gray-500">PITCH US YOUR VISION.</span>
            </h1>

            <p className="mt-10 text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
              We are always looking for sharp problem-solvers, systems architects, and product builders.
              If you believe you belong at Xortican, introduce yourself.
            </p>

            <div className="mt-16 flex flex-col sm:flex-row gap-6 items-center">
              <button
                onClick={onGeneralApply}
                className="relative cursor-pointer group px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs overflow-hidden transition-colors duration-300"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                  Pitch Your Profile
                </span>
                <div className="absolute inset-0 bg-green-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>

              <a
                href="mailto:contact@xorticantechnologies.com?subject=Speculative%20Career%20Inquiry%20-%20Xortican"
                className="text-white cursor-pointer font-bold uppercase tracking-widest text-xs border-b border-white/20 pb-2 hover:border-green-500 transition-colors duration-300"
              >
                Email Talent Leads
              </a>
            </div>
          </div>

          {/* Large Faded Background Text */}
          <div className="absolute -bottom-10 -right-10 text-[10rem] md:text-[15rem] font-black text-white opacity-[0.03] select-none pointer-events-none uppercase italic">
            XRTN
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
