const AIDataCapabilities = () => {
  const capabilities = [
    {
      title: 'Machine Learning',
      tag: 'Autonomous Logic',
      desc: 'Developing custom neural architectures that adapt and evolve based on incoming data streams.',
      metric: '99.2% Accuracy',
    },
    {
      title: 'Data Analytics',
      tag: 'Predictive Modeling',
      desc: 'Deep-tier statistical processing to identify market shifts before they happen.',
      metric: 'Real-time Sync',
    },
    {
      title: 'Generative AI',
      tag: 'Content Engine',
      desc: 'Leveraging LLMs and generative models to automate complex creative and technical workflows.',
      metric: 'Zero Latency',
    },
    {
      title: 'Big Data',
      tag: 'High-Volume Ingestion',
      desc: 'Architecting petabyte-scale pipelines for secure, high-speed data distribution.',
      metric: 'Scalable Node',
    },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 border-y border-[#E8ECF3] relative overflow-hidden">
      <div className="container">
        {/* Header Block */}
        <div className="mb-14">
          <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Core Functions
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
            Neural <span className="text-[#0894CC]">Capabilities.</span>
          </h2>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-[#E8ECF3] rounded-2xl p-8 md:p-10 shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all duration-300 group relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-[#F28533] text-xs font-semibold tracking-wider uppercase bg-[#FFF3E8] border border-[#F28533]/20 px-3.5 py-1 rounded-full">
                  {item.tag}
                </span>
                <span className="text-[#202B45] text-xs font-bold">
                  {item.metric}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                {item.title}
              </h3>

              <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-md mb-8">
                {item.desc}
              </p>

              <div className="flex items-center gap-4">
                <div className="h-1.5 w-full bg-[#E6F5FB] rounded-full overflow-hidden">
                  <div className="h-full bg-[#0894CC] w-1/3 group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
                <span className="text-[#0894CC] text-xs font-bold">0{i + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Specification Bar */}
        <div className="mt-12 flex flex-wrap justify-center md:justify-between items-center gap-6 border-t border-[#E8ECF3] pt-8 text-xs font-semibold text-[#667085]">
          <div>TensorFlow v2.0 Verified</div>
          <div>PyTorch Optimized</div>
          <div>HuggingFace Integrated</div>
        </div>
      </div>
    </section>
  );
};

export default AIDataCapabilities;
