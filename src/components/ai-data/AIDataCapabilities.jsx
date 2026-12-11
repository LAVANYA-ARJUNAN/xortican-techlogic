import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const AIDataCapabilities = () => {
  const capabilities = [
    {
      title: 'Machine Learning',
      tag: 'Applied Models',
      desc: 'Developing custom machine learning workflows tailored to classify records, forecast trends, and assist operational decisions.',
      metric: 'Custom Models',
    },
    {
      title: 'Data Analytics',
      tag: 'Reporting Insights',
      desc: 'Structured statistical summaries and interactive KPI dashboards giving teams clear visibility across departments.',
      metric: 'Actionable KPIs',
    },
    {
      title: 'Generative AI',
      tag: 'Workflow Automation',
      desc: 'Integrating LLMs and RAG retrieval pipelines to streamline document search, summarization, and intake workflows.',
      metric: 'RAG & Assistants',
    },
    {
      title: 'Data Pipelines',
      tag: 'Structured Ingestion',
      desc: 'Architecting reliable ETL pipelines for clean, deduplicated, and validated business data synchronization.',
      metric: 'Clean ETL',
    },
  ];

  return (
    <section
      id="ai-data-offerings"
      className="scroll-mt-20 bg-[#120D24] py-16 md:py-24 border-b border-white/10 relative overflow-hidden"
    >
      <div className="container">
        {/* Header Block */}
        <div className="mb-14">
          <Reveal direction="down" distance={16} duration={0.5}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Technical Breakdown</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Core AI &amp; Data <span className="text-[#A855F7]">Capabilities.</span>
            </h2>
          </Reveal>
        </div>

        {/* Capabilities Grid */}
        <StaggerGroup staggerDelay={0.11} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {capabilities.map((item, i) => (
            <StaggerItem key={item.title} direction="scale" className="h-full">
              <div className="bg-[#0B0816] border border-white/10 rounded-2xl p-7 lg:p-9 shadow-xs hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden flex flex-col h-full">
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-7 min-h-[2rem]">
                    <span className="text-[#22D3EE] text-xs font-semibold tracking-wider uppercase bg-[#16243B] border border-[#22D3EE]/20 px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                      {item.tag}
                    </span>
                    <span className="text-white text-xs font-bold whitespace-nowrap shrink-0">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white leading-snug mb-3 group-hover:text-[#A855F7] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed max-w-md mb-8">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-1.5 w-full bg-[#2D1B4E] rounded-full overflow-hidden">
                    <div className="h-full bg-[#A855F7] w-1/3 group-hover:w-full transition-all duration-500 rounded-full" />
                  </div>
                  <span className="text-[#A855F7] text-xs font-bold">0{i + 1}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Technical Specification Bar */}
        <Reveal direction="up" delay={0.16}>
          <div className="mt-12 flex flex-wrap justify-center md:justify-between items-center gap-6 border-t border-white/10 pt-8 text-xs font-semibold text-[#9CA3AF]">
            <div>Python &amp; FastAPI</div>
            <div>PyTorch &amp; Scikit-Learn</div>
            <div>LangChain &amp; RAG Pipelines</div>
            <div>PostgreSQL &amp; Structured ETL</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AIDataCapabilities;
