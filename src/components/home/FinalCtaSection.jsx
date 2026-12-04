import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FinalCtaSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        <div className="relative rounded-3xl bg-[#F7F9FC] border border-[#E8ECF3] px-6 py-14 sm:px-12 sm:py-16 md:py-20 overflow-hidden text-center shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          {/* Minimal Decorative Technology Grid & Subtle Accents */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(8, 148, 204, 0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#E6F5FB]/80 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#FFF3E8]/90 pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Let&apos;s Collaborate</span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#202B45] tracking-tight leading-[1.15] mb-5">
              Have an Idea? Let&apos;s Turn It{' '}
              <span className="text-[#0894CC]">Into Reality.</span>
            </h2>

            <p className="text-[#667085] text-base md:text-lg leading-relaxed mb-10">
              Whether you&apos;re planning a new digital product or looking to transform your existing business, let&apos;s build something meaningful together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#0894CC] text-white font-semibold text-sm hover:bg-[#0679A8] transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/40 transition-all duration-200"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
