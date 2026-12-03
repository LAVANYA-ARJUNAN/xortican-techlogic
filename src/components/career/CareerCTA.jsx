const CareerCTA = ({ onGeneralApply }) => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center overflow-hidden shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#EAF0FF] opacity-80 pointer-events-none"
          />

          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Speculative Inquiries
            </span>

            <h3 className="font-bold text-[#202B45] mb-5 leading-tight text-3xl md:text-5xl tracking-tight">
              Don’t See Your Role?{' '}
              <span className="text-[#5279D9]">Pitch Us Your Vision.</span>
            </h3>

            <p className="text-[#667085] text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              We are always looking for sharp problem-solvers, systems architects, and product builders.
              If you believe you belong at Xortican, introduce yourself.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={onGeneralApply}
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
              >
                Pitch Your Profile →
              </button>

              <a
                href="mailto:contact@xorticantechnologies.com?subject=Speculative%20Career%20Inquiry%20-%20Xortican"
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] transition-colors text-center"
              >
                Email Talent Leads
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
