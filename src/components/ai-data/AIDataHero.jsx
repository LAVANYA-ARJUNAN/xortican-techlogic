import { useNavigate } from 'react-router-dom';
import AIDataHeroImg from '../../assets/strategy/ai-data-hero.jpg';

const AIDataHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20 w-full flex items-center justify-center overflow-hidden bg-white border-b border-[#E8ECF3]">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6F5FB] rounded-full opacity-70 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#E6F5FB]/60 rounded-full opacity-60 pointer-events-none" />

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[#F28533]/25 bg-[#FFF3E8] rounded-full">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F28533] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F28533]" />
            </span>
            <p className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
              Intelligence System Initialized
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
            Predictive <span className="text-[#0894CC]">Intelligence.</span>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-[#667085] text-base md:text-lg leading-relaxed mb-9">
            Transforming raw datasets into autonomous decision-making architectures.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-sm transition-all cursor-pointer"
            >
              View Analytics →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#E6F5FB] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full transition-all cursor-pointer"
            >
              Train My Data
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-xs">
            <div className="border-l-2 border-[#0894CC] pl-3 text-left">
              <p className="text-[#667085] uppercase tracking-wider">Neural Latency</p>
              <p className="text-[#0894CC] font-bold">0.0042ms Standard</p>
            </div>
            <div className="border-l-2 border-[#0894CC] pl-3 text-left">
              <p className="text-[#667085] uppercase tracking-wider">Data Flow</p>
              <p className="text-[#0894CC] font-bold">Global Ingestion Active</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#E8ECF3] shadow-lg bg-[#F7F9FC] aspect-[4/3]">
            <img
              src={AIDataHeroImg}
              className="w-full h-full object-cover object-center"
              alt="Xortican AI and Data Intelligence"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDataHero;
