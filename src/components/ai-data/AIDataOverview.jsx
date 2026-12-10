import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Bot, BrainCircuit, Database } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const AIDataOverview = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <Reveal direction="down" distance={16} duration={0.5}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Overview</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
              Practical Intelligence Built Into{' '}
              <span className="text-[#0894CC]">Everyday Software</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-base md:text-lg leading-relaxed">
              Rather than standalone experiments, we separate our offerings into two focused groups—Applied AI models and clean Data Engineering—designed to embed directly inside your portals and reporting tools.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Group 1: AI Solutions */}
          <Reveal direction="left" delay={0.08} className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-xs space-y-5 xrt-card-hover">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8ECF3]">
              <span className="px-3.5 py-1 rounded-full bg-[#E6F5FB] text-[#0894CC] text-xs font-bold uppercase tracking-wider">
                Applied AI Services
              </span>
              <span className="text-xs font-semibold text-[#667085]">Python · FastAPI · LLMs</span>
            </div>

            <Link
              to="/services/machine-learning"
              className="group flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202B45] group-hover:text-[#0894CC] mb-1">
                    Machine Learning
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed">
                    Predictive scoring, classification models, and Python/FastAPI endpoints integrated into portals.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0894CC] shrink-0 mt-1" />
            </Link>

            <Link
              to="/services/generative-ai"
              className="group flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202B45] group-hover:text-[#0894CC] mb-1">
                    Generative AI &amp; RAG
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed">
                    Document search, citation-backed assistants, and structured data extraction workflows.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0894CC] shrink-0 mt-1" />
            </Link>
          </Reveal>

          {/* Group 2: Data Solutions */}
          <Reveal direction="right" delay={0.14} className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-xs space-y-5 xrt-card-hover">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8ECF3]">
              <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-wider">
                Data &amp; Analytics Services
              </span>
              <span className="text-xs font-semibold text-[#667085]">SQL · ETL · Dashboards</span>
            </div>

            <Link
              to="/services/data-analytics"
              className="group flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202B45] group-hover:text-[#0894CC] mb-1">
                    Data Analytics
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed">
                    Unified KPI dashboards, filterable reporting tables, and automated business summaries.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0894CC] shrink-0 mt-1" />
            </Link>

            <Link
              to="/services/big-data"
              className="group flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202B45] group-hover:text-[#0894CC] mb-1">
                    Big Data &amp; ETL Pipelines
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed">
                    Automated data ingestion, cleaning, deduplication, and indexed reporting storage.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0894CC] shrink-0 mt-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AIDataOverview;
