import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const StrategicPillars = () => {
  return (
    <section className="bg-[#120D24] py-16 md:py-24 border-b border-white/10">
      <div className="container">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12 border-b border-[#E8ECF3] pb-6">
          <Reveal direction="left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Transformation &amp; Advisory</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Digital &amp; Business <span className="heading-highlight text-[#A855F7]">Transformation</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <p className="text-[#667085] text-sm max-w-md leading-relaxed">
              Practical consulting for businesses moving from manual spreadsheets or outdated portals to modern, unified digital systems.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Block 1: Digital Product Strategy */}
          <Reveal direction="left" className="md:col-span-8 h-full">
            <Link
              to="/services/digital-product-strategy"
              className="group border border-[#E8ECF3] bg-[#F7F9FC] rounded-2xl p-8 md:p-10 hover:-translate-y-1 hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all flex flex-col justify-between h-full"
            >
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-semibold mb-4">
                  01 · Product Roadmapping
                </div>
                <h3 className="text-2xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                  Digital Product Strategy
                </h3>
                <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-xl mb-6">
                  Translate commercial goals into clear release milestones—defining core user personas, prioritizing MVP workflows, and sequencing future enhancements without scope creep.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0894CC]">
                <span>Explore Digital Product Strategy</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </Reveal>

          {/* Block 2: Technology Strategy */}
          <Reveal direction="right" delay={0.08} className="md:col-span-4 h-full">
            <Link
              to="/services/technology-strategy"
              className="group rounded-2xl bg-[#0894CC] p-8 flex flex-col justify-between text-white shadow-sm hover:-translate-y-1 hover:bg-[#0679A8] transition-all h-full"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#E6F5FB] mb-4">
                  02 · Technical Advisory
                </div>
                <h3 className="text-2xl font-bold mb-3">Technology Strategy</h3>
                <p className="text-[#E6F5FB] text-sm leading-relaxed mb-6">
                  Stack audits, build-vs-buy evaluations, and phased modernization paths tailored to long-term maintainability.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <span>View Tech Strategy</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </Reveal>

          {/* Block 3: Legacy Workflow Modernization */}
          <Reveal direction="up" delay={0.1} className="md:col-span-5 h-full">
            <div className="border border-[#E8ECF3] bg-[#F7F9FC] rounded-2xl p-8 h-full">
              <div className="w-10 h-1 bg-[#F28533] rounded-full mb-5" />
              <h3 className="text-xl font-bold text-[#202B45] mb-3">
                Process &amp; Portal Modernization
              </h3>
              <p className="text-[#667085] text-sm leading-relaxed">
                Map fragmented spreadsheets, paper registers, or disconnected forms into structured CRM, ERP, healthcare, or institutional workflows.
              </p>
            </div>
          </Reveal>

          {/* Block 4: Integration Planning */}
          <Reveal direction="up" delay={0.16} className="md:col-span-7 h-full">
            <div className="border border-[#E8ECF3] bg-[#F7F9FC] rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 h-full">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0894CC] block mb-2">
                  04 · System Readiness
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-2">
                  Connected API &amp; Cloud Planning
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  Plan payment gateways, automated notifications, role-based access, and analytics readiness before development starts.
                </p>
              </div>
              <Link
                to="/solutions"
                className="px-5 py-2.5 rounded-full bg-white border border-[#E8ECF3] text-xs font-semibold text-[#202B45] hover:border-[#0894CC] hover:text-[#0894CC] shrink-0 transition-colors"
              >
                View Solutions →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default StrategicPillars;
