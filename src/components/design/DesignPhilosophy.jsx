const DesignPhilosophy = () => {
  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 relative overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: The Vision */}
          <div className="bg-white border border-[#E8ECF3] rounded-2xl p-8 md:p-14 shadow-xs hover:border-[#5279D9]/50 hover:shadow-md transition-all group">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold tracking-wider uppercase mb-6">
              Vision Protocol
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight mb-5 leading-tight">
              Aesthetic <span className="text-[#5279D9]">Precision.</span>
            </h3>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed mb-8">
              We eliminate the noise to focus on the signal. Every pixel serves a functional purpose within the user journey.
            </p>
            <div className="flex gap-3">
              <div className="h-1 w-12 bg-[#5279D9] rounded-full" />
              <div className="h-1 w-4 bg-[#EAF0FF] rounded-full" />
              <div className="h-1 w-4 bg-[#EAF0FF] rounded-full" />
            </div>
          </div>

          {/* Right Column: The Logic */}
          <div className="bg-white border border-[#E8ECF3] rounded-2xl p-8 md:p-14 shadow-xs hover:border-[#5279D9]/50 hover:shadow-md transition-all group">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold tracking-wider uppercase mb-6">
              Interaction Logic
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight mb-5 leading-tight">
              Emotional <span className="text-[#5279D9]">Response.</span>
            </h3>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed mb-8">
              Design is a dialogue. We engineer interfaces that react intuitively, creating a lasting connection with the user.
            </p>
            <div className="flex gap-3">
              <div className="h-1 w-4 bg-[#EAF0FF] rounded-full" />
              <div className="h-1 w-4 bg-[#EAF0FF] rounded-full" />
              <div className="h-1 w-12 bg-[#5279D9] rounded-full" />
            </div>
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-[#667085]">
          <div>User Retention Target: 85%</div>
          <div>Micro-Interaction Latency: 0ms</div>
        </div>
      </div>
    </section>
  );
};

export default DesignPhilosophy;
