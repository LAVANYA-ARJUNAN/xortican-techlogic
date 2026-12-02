const CareerCTA = ({ onGeneralApply }) => {
  return (
    <section className="py-16 md:py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        <div className="relative group">
          {/* Glowing Border Effect matching SolutionCTA */}
          <div className="absolute -inset-1 bg-linear-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

          <div className="relative bg-black border border-white/10 rounded-2xl p-8 md:p-16 text-center">
            <p className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-6">
              Speculative Inquiries
            </p>

            <h3 className="font-black text-white mb-6 leading-tight uppercase text-3xl md:text-5xl tracking-tight">
              DON’T SEE YOUR ROLE? <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600 italic">
                PITCH US YOUR VISION.
              </span>
            </h3>

            <p className="text-gray-400 text-sm md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
              We are always looking for sharp problem-solvers, systems architects, and product builders.
              If you believe you belong at Xortican, introduce yourself.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Primary Call to Action matching SolutionCTA */}
              <button
                onClick={onGeneralApply}
                className="w-full sm:w-auto sm:px-6 md:px-10 cursor-pointer py-3.5 bg-green-500 text-black font-black uppercase tracking-tighter rounded-sm hover:bg-white transition-colors duration-300"
              >
                Pitch Your Profile
              </button>

              {/* Secondary Contact matching SolutionCTA */}
              <a
                href="mailto:contact@xorticantechnologies.com?subject=Speculative%20Career%20Inquiry%20-%20Xortican"
                className="w-full sm:w-auto cursor-pointer text-white font-bold flex items-center justify-center gap-2 group/link"
              >
                <span className="border-b border-white/20 group-hover/link:border-green-500 transition-colors">
                  Email Talent Leads
                </span>
                <span className="text-green-500 group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
