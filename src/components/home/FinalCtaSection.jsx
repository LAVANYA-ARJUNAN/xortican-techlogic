import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../animations/Reveal';

const FinalCtaSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24]">
      <div className="container">
        <div className="relative rounded-3xl stat-card-glow px-6 py-14 sm:px-12 sm:py-16 md:py-20 overflow-hidden text-center">
          {/* Minimal Decorative Technology Grid & Subtle Accents */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-45 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(168,85,247, 0.14) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>Let&apos;s Collaborate</span>
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-5">
                Have an Idea? Let&apos;s Turn It{' '}
                <span className="heading-highlight text-[#A855F7]">Into Reality.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.16}>
              <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-10">
                Whether you&apos;re planning a new digital product or looking to transform your existing business, let&apos;s build something meaningful together.
              </p>
            </Reveal>

            <Reveal direction="scale" delay={0.22}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full btn-gradient text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#120D24] text-white font-semibold text-sm border border-white/10 hover:bg-[#2D1B4E] hover:text-[#A855F7] hover:border-[#A855F7]/40 transition-all duration-200"
                >
                  Explore Our Services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
