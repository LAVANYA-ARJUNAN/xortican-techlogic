const CapabilitiesSection = () => {
  const expertises = [
    { id: '01', title: 'Enterprise Software', tag: 'Scalability' },
    { id: '02', title: 'Visual Storytelling', tag: 'Creative' },
    { id: '03', title: 'AI Integration', tag: 'Intelligence' },
    { id: '04', title: 'System Architecture', tag: 'Foundation' },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
              We Turn Complexity{' '}
              <span className="text-[#5279D9]">Into Competitive Advantage.</span>
            </h2>
          </div>
          <div className="pb-1">
            <p className="text-[#667085] max-w-xs text-sm leading-relaxed">
              Engineering the standard for high-performance digital ecosystems.
            </p>
          </div>
        </div>

        {/* The List */}
        <div className="divide-y divide-[#E8ECF3] border-y border-[#E8ECF3]">
          {expertises.map((item) => (
            <div
              key={item.id}
              className="group relative py-8 px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between transition-colors duration-300 hover:bg-[#F7F9FC] rounded-xl"
            >
              <div className="flex items-center gap-6">
                <span className="w-10 h-10 rounded-xl bg-[#EAF0FF] text-[#5279D9] font-bold text-sm flex items-center justify-center group-hover:bg-[#5279D9] group-hover:text-white transition-colors">
                  {item.id}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-[#202B45] group-hover:text-[#5279D9] transition-colors">
                  {item.title}
                </h3>
              </div>

              <div className="mt-4 md:mt-0 flex items-center gap-4">
                <span className="px-4 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E8ECF3] text-xs font-semibold text-[#5279D9] uppercase tracking-wider group-hover:bg-[#EAF0FF]">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
