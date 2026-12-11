import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Lightbulb, Repeat } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const StrategyDiscovery = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3]">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
        {/* Left: Product Discovery & Rapid Prototyping */}
        <Reveal direction="left" className="lg:col-span-7 bg-white border border-[#E8ECF3] rounded-3xl p-7 lg:p-8 xl:p-10 shadow-xs flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Discovery &amp; Planning</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight mb-4">
              Validating Requirements{' '}
              <span className="text-[#0894CC]">Before Engineering</span>
            </h2>
            <p className="text-[#667085] text-base leading-relaxed mb-8">
              Through structured Product Discovery and Rapid Prototyping, we verify screen flows, role permissions, and integration assumptions before committing engineering sprints.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 items-stretch">
              <Link
                to="/services/product-discovery"
                className="group p-6 lg:p-5 xl:p-6 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center mb-4">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] group-hover:text-[#0894CC] leading-snug mb-2 sm:min-h-[3.25rem] transition-colors">
                    Product Discovery
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed mb-4">
                    Stakeholder interviews, workflow mapping, and sprint-ready user story specifications.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0894CC]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <Link
                to="/services/rapid-prototyping"
                className="group p-6 lg:p-5 xl:p-6 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:bg-white hover:border-[#0894CC]/50 transition-all flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#202B45] group-hover:text-[#0894CC] leading-snug mb-2 sm:min-h-[3.25rem] transition-colors">
                    Rapid Prototyping
                  </h3>
                  <p className="text-xs text-[#667085] leading-relaxed mb-4">
                    Interactive Figma wireframes built quickly to test navigation and gather team feedback early.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0894CC]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Right: Design Thinking & Lean Methods */}
        <Reveal direction="right" delay={0.1} className="lg:col-span-5 bg-white border border-[#E8ECF3] rounded-3xl p-7 lg:p-8 xl:p-10 shadow-xs flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#0894CC] mb-3">
              Supporting Methods
            </p>
            <h3 className="text-2xl font-bold text-[#202B45] mb-4">
              How Our Methodology Guides Strategy
            </h3>
            <p className="text-sm text-[#667085] leading-relaxed mb-6">
              We apply human-centered discovery and lean MVP prioritization so every product plan balances user usability with practical delivery speed.
            </p>

            <div className="space-y-4">
              <Link
                to="/methods/design-thinking"
                className="group block p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#0894CC]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#202B45] group-hover:text-[#0894CC]">
                    <Lightbulb className="w-4 h-4 text-[#F28533]" />
                    <span>Design Thinking</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0894CC]" />
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Empathize with end users, define core pain points, and prototype screens before coding.
                </p>
              </Link>

              <Link
                to="/methods/lean-product-development"
                className="group block p-4 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#0894CC]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#202B45] group-hover:text-[#0894CC]">
                    <Repeat className="w-4 h-4 text-[#0894CC]" />
                    <span>Lean Product Development</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#0894CC]" />
                </div>
                <p className="text-xs text-[#667085] leading-relaxed">
                  Launch focused MVPs quickly, observe real usage, and expand features cleanly in phases.
                </p>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default StrategyDiscovery;
