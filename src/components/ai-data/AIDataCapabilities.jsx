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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Technical Breakdown</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
              Core AI &amp; Data <span className="text-[#0894CC]">Capabilities.</span>
            </h2>
          </Reveal>
        </div>

        {/* Capabilities Grid */}
        <StaggerGroup staggerDelay={0.11} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {capabilities.map((item, i) => (
            <StaggerItem key={item.title} direction="scale" className="h-full">
              <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl p-7 lg:p-9 shadow-xs hover:bg-white hover:border-[#0894CC]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden flex flex-col h-full">
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-7 min-h-[2rem]">
                    <span className="text-[#F28533] text-xs font-semibold tracking-wider uppercase bg-[#FFF3E8] border border-[#F28533]/20 px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                      {item.tag}
                    </span>
                    <span className="text-[#202B45] text-xs font-bold whitespace-nowrap shrink-0">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#202B45] leading-snug mb-3 group-hover:text-[#0894CC] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-md mb-8">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-1.5 w-full bg-[#E6F5FB] rounded-full overflow-hidden">
                    <div className="h-full bg-[#0894CC] w-1/3 group-hover:w-full transition-all duration-500 rounded-full" />
                  </div>
                  <span className="text-[#0894CC] text-xs font-bold">0{i + 1}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Technical Specification Bar */}
        <Reveal direction="up" delay={0.16}>
          <div className="mt-12 flex flex-wrap justify-center md:justify-between items-center gap-6 border-t border-[#E8ECF3] pt-8 text-xs font-semibold text-[#667085]">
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
