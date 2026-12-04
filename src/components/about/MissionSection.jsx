const MissionSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Vision &amp; Mission
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#202B45] tracking-tight leading-[1.15]">
              Bridging{' '}
              <span className="text-[#5279D9]">The Gap</span>{' '}
              Between Vision &amp; Reality.
            </h2>

            <p className="mt-5 text-[#667085] text-base leading-relaxed">
              Every website, portal, and application we build is guided by clarity, long-term maintainability, and measurable business outcomes.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <div className="w-20 h-1 rounded-full bg-[#5279D9]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#5279D9]/40"></div>
            </div>
          </div>

          {/* RIGHT SIDE: Mission & Vision Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-[0_8px_30px_rgba(32,43,69,0.04)] flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-wider mb-5">
                  Our Mission
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-3">
                  Empower Growth Through Engineering
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  To empower businesses and institutions with fast, user-friendly websites, custom web applications, and dependable technical support that solve real operational challenges.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-[#E8ECF3] text-xs font-semibold uppercase tracking-wider text-[#5279D9]">
                Practical · Reliable · Scalable
              </div>
            </div>

            <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-[0_8px_30px_rgba(32,43,69,0.04)] flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-wider mb-5">
                  Our Vision
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-3">
                  Setting the Standard for Digital Craft
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  To be a trusted global technology partner recognized for technical excellence, clean UI/UX design, and digital products built to stand the test of scale.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-[#E8ECF3] text-xs font-semibold uppercase tracking-wider text-[#5279D9]">
                Xortican Techlogic // 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
