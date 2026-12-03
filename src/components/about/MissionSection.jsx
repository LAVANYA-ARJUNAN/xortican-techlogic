const MissionSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Our Mission
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#202B45] tracking-tight leading-[1.15]">
              Bridging{' '}
              <span className="text-[#5279D9]">The Gap</span>{' '}
              Between Vision &amp; Reality.
            </h2>

            <div className="flex items-center gap-3 mt-8">
              <div className="w-20 h-1 rounded-full bg-[#5279D9]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#5279D9]/40"></div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-[0_8px_30px_rgba(32,43,69,0.04)] space-y-6">
              <p className="text-[#202B45] text-lg md:text-xl font-semibold leading-relaxed">
                At Xortican, we empower businesses with digital solutions that are not only functional but{' '}
                <span className="text-[#5279D9] underline decoration-1 underline-offset-8">
                  transformative
                </span>.
              </p>

              <div className="h-px w-full bg-[#E8ECF3]" />

              <p className="text-[#667085] text-base leading-relaxed italic">
                &ldquo;We don&apos;t just write code; we architect experiences. Our vision is to become the global benchmark for technical excellence.&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="w-9 h-9 rounded-full bg-[#EAF0FF] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#5279D9]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#667085]">
                  Xortican Engineering // 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
