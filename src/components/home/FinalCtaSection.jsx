import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FinalCtaSection = () => {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white">
      <div className="container">
        <div className="relative rounded-3xl bg-[#F5F7FC] border border-[#E6EAF2] px-6 py-14 sm:px-12 sm:py-16 md:py-20 overflow-hidden text-center">
          {/* Minimal Decorative Technology Grid & Subtle Accents */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(66, 99, 235, 0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#4263EB]/5 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#4263EB]/5 pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4263EB]" />
              <span>Let&apos;s Collaborate</span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#172033] tracking-tight leading-[1.15] mb-5">
              Have an Idea? Let&apos;s Turn It Into Reality.
            </h2>

            <p className="text-[#687386] text-base md:text-lg leading-relaxed mb-10">
              Whether you&apos;re planning a new digital product or looking to transform your existing business, let&apos;s build something meaningful together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#4263EB] text-white font-semibold text-sm hover:bg-[#3451C6] transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(66,99,235,0.45)]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/solutions"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#4263EB] font-semibold text-sm border border-[#4263EB]/30 hover:bg-white hover:border-[#4263EB] transition-all duration-200"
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
