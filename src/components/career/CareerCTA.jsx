const CareerCTA = ({ onGeneralApply }) => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-[#0B0816] border border-white/10 rounded-3xl p-8 md:p-16 text-center overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Open Applications</span>
            </span>

            <h3 className="font-bold text-white mb-5 leading-tight text-3xl md:text-5xl tracking-tight">
              Don’t See an Exact Fit?{' '}
              <span className="heading-highlight text-[#A855F7]">Share Your Profile.</span>
            </h3>

            <p className="text-[#9CA3AF] text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              We welcome developers, UI/UX designers, and problem-solvers who align with our work at Xortican Techlogic. Send your resume or portfolio for upcoming opportunities.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={onGeneralApply}
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
              >
                Apply Now →
              </button>

              <a
                href="mailto:hr@xorticantechlogic.com?subject=Career%20Inquiry%20-%20Xortican%20Techlogic"
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors text-center"
              >
                Email Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
