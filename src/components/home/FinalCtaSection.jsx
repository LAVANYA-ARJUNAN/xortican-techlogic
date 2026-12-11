import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';
import SectionHeading from '../common/SectionHeading';

const FinalCtaSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        <div className="relative rounded-3xl bg-[#F7F9FC] border border-[#E8ECF3] px-6 py-14 sm:px-12 sm:py-16 md:py-20 overflow-hidden text-center shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          {/* Minimal Decorative Technology Grid & Subtle Accents */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 pointer-events-none animate-float-slow"
            style={{
              backgroundImage:
                'radial-gradient(rgba(8, 148, 204, 0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <SectionHeading
              eyebrow="GET STARTED"
              titlePrefix="Let's Build Something"
              titleHighlight="Great"
              description="Whether you're planning a new digital product or looking to transform your existing business, let's build something meaningful together."
              align="center"
              className="mb-10"
            />

            <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0894CC] text-white font-semibold text-sm hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/40 transition-all duration-200"
              >
                Explore Our Services
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
