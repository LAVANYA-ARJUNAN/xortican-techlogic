import { useNavigate } from 'react-router-dom';
import AIDataHeroImg from '../../assets/strategy/ai-data-hero.jpg';

const AIDataHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 w-full flex items-center justify-center overflow-hidden bg-white border-b border-[#E8ECF3]">
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#FFF3E8] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
              Applied AI &amp; Data Solutions
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
            Applied AI &amp;{' '}
            <span className="text-[#0894CC]">Data Engineering</span>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-[#667085] text-base md:text-lg leading-relaxed mb-9">
            Xortican Technologies integrates practical machine learning models, grounded RAG workflows, interactive KPI dashboards, and structured ETL pipelines directly into modern web platforms.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
            <button
              type="button"
              onClick={() => document.getElementById('ai-data-offerings')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] transition-all cursor-pointer"
            >
              Explore Capabilities ↓
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#E6F5FB] hover:text-[#0894CC] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full transition-all cursor-pointer"
            >
              Discuss an AI Use Case
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8">
            <div className="border-l-2 border-[#0894CC] pl-3 text-left">
              <p className="text-xs text-[#667085] uppercase tracking-wider">AI &amp; Backend Core</p>
              <p className="text-xs sm:text-sm text-[#202B45] font-bold">Python · FastAPI · LangChain</p>
            </div>
            <div className="border-l-2 border-[#F28533] pl-3 text-left">
              <p className="text-xs text-[#667085] uppercase tracking-wider">Data &amp; BI Layer</p>
              <p className="text-xs sm:text-sm text-[#202B45] font-bold">PostgreSQL · ETL · Dashboards</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] bg-[#F7F9FC] p-3 sm:p-4">
            <img
              src={AIDataHeroImg}
              className="w-full aspect-[4/3] rounded-2xl object-cover object-center"
              alt="Xortican Applied AI and Data Pipelines"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDataHero;
