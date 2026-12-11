import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const BlogCTASection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-hidden">
      <div className="container relative z-10 text-center">
        {/* Status Badge */}
        <Reveal direction="down">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[#22D3EE]/25 bg-[#16243B] rounded-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]"></span>
            </span>
            <span className="text-[#22D3EE] text-xs font-semibold tracking-wider uppercase">
              Project Incubation &amp; Consultation
            </span>
          </div>
        </Reveal>

        {/* Main Heading */}
        <Reveal direction="up" delay={0.08}>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Ready to Build Your <br />
            <span className="text-[#A855F7]">Next Digital Product?</span>
          </h2>
        </Reveal>

        {/* Subtext */}
        <Reveal direction="up" delay={0.14}>
          <p className="max-w-2xl mx-auto text-[#9CA3AF] text-sm sm:text-base md:text-lg leading-relaxed mb-10">
            Transform technical insights into high-throughput enterprise realities. Our software architects and engineers are standing by to scale your product vision.
          </p>
        </Reveal>

        {/* Action Buttons */}
        <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white font-semibold text-sm rounded-full shadow-sm hover:-translate-y-0.5 transition-all text-center"
          >
            Start a Project →
          </Link>

          <Link
            to="/engineering"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] hover:bg-[#2D1B4E] text-white font-semibold text-sm border border-white/10 rounded-full transition-all text-center"
          >
            Explore Engineering Stack
          </Link>
        </Reveal>

        {/* Verification Bullets */}
        <Reveal direction="up" delay={0.24} className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#9CA3AF]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#A855F7]" /> High-Performance MERN Engineering
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#A855F7]" /> Enterprise Zero-Trust Cloud
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#A855F7]" /> End-to-End Agile Delivery
          </span>
        </Reveal>
      </div>
    </section>
  );
};

export default BlogCTASection;
