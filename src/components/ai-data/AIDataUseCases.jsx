import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const USE_CASES = [
  {
    sector: 'Education & Institutes',
    title: 'Admissions & Attendance Analytics',
    detail:
      'Consolidate enrollment inquiries, batch attendance logs, and fee collections into clear visual dashboards inside CRM/ERP portals.',
  },
  {
    sector: 'Document-Heavy Teams',
    title: 'Internal Knowledge & SOP Search (RAG)',
    detail:
      'Enable staff to query manuals, policy PDFs, or operational notes with citation-backed answers scoped strictly to approved files.',
  },
  {
    sector: 'Sales & CRM Portals',
    title: 'Lead Prioritization & Follow-Up Summaries',
    detail:
      'Use historical conversion patterns and structured notes to highlight active inquiries and reduce manual data entry.',
  },
  {
    sector: 'Multi-Source Operations',
    title: 'Automated Reporting & ETL Sync',
    detail:
      'Replace weekly CSV merging with scheduled Python ETL pipelines that clean, validate, and refresh management views.',
  },
];

const AIDataUseCases = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal direction="down" distance={16} duration={0.5}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Business Applications</span>
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                Where AI &amp; Data Add{' '}
                <span className="text-[#0894CC]">Practical Value</span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-base max-w-md leading-relaxed">
              Grounded applications aligned with the web portals, CRM systems, and institutional platforms Xortican builds.
            </p>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.11} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {USE_CASES.map((item, idx) => (
            <StaggerItem key={item.title} direction="up" className="h-full">
              <div className="p-7 sm:p-8 bg-white border border-[#E8ECF3] rounded-2xl shadow-xs flex flex-col justify-between h-full xrt-card-hover">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#E6F5FB] text-[#0894CC] text-xs font-semibold">
                      {item.sector}
                    </span>
                    <span className="text-xs font-bold text-[#F28533]">0{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#202B45] mb-2.5">{item.title}</h3>
                  <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default AIDataUseCases;
