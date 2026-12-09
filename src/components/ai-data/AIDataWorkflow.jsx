const AI_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Use-Case Discovery',
    description:
      'Identify where automation, search, or data analytics solves a measurable business bottleneck without unnecessary complexity.',
  },
  {
    step: '02',
    title: 'Data Preparation',
    description:
      'Clean, structure, and validate source documents, schemas, or API feeds before connecting models or analytics pipelines.',
  },
  {
    step: '03',
    title: 'Model & API Integration',
    description:
      'Connect Python/FastAPI services, RAG retrieval workflows, or analytics endpoints cleanly into your web application.',
  },
  {
    step: '04',
    title: 'Evaluation & Handover',
    description:
      'Verify output quality against edge cases, document prompts and endpoints, and deploy with monitoring.',
  },
];

const AIDataWorkflow = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Applied AI Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
              From Data to{' '}
              <span className="text-[#0894CC]">Production Intelligence</span>
            </h2>
          </div>

          <p className="text-[#667085] text-base max-w-md leading-relaxed">
            A structured four-step engineering workflow to integrate AI and data pipelines safely into everyday business software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 items-stretch">
          {AI_WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="group p-7 lg:p-5 xl:p-7 bg-white border border-[#E8ECF3] rounded-2xl hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] font-bold text-sm items-center justify-center mb-5 group-hover:bg-[#0894CC] group-hover:text-white transition-colors">
                  {item.step}
                </span>
                <h3 className="text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-2.5 sm:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIDataWorkflow;
