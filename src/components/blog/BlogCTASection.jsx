import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const BlogCTASection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Subtle Light-Blue Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-140 h-96 md:h-140 bg-[#EAF0FF]/60 blur-[100px] rounded-full pointer-events-none" />

      <div className="container relative z-10 text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[#5279D9]/25 bg-[#EAF0FF] rounded-full">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5279D9] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5279D9]"></span>
          </span>
          <span className="text-[#5279D9] text-xs font-semibold tracking-wider uppercase">
            Project Incubation &amp; Consultation
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
          Ready to Build Your <br />
          <span className="text-[#5279D9]">Next Digital Product?</span>
        </h2>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-[#667085] text-sm sm:text-base md:text-lg leading-relaxed mb-10">
          Transform technical insights into high-throughput enterprise realities. Our software architects and engineers are standing by to scale your product vision.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#5279D9] hover:bg-[#3F66C5] text-white font-semibold text-sm rounded-full shadow-sm transition-all text-center"
          >
            Start a Project →
          </Link>

          <Link
            to="/engineering"
            className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#EAF0FF] text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full transition-all text-center"
          >
            Explore Engineering Stack
          </Link>
        </div>

        {/* Verification Bullets */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#667085]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#5279D9]" /> High-Performance MERN Engineering
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#5279D9]" /> Enterprise Zero-Trust Cloud
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#5279D9]" /> End-to-End Agile Delivery
          </span>
        </div>
      </div>
    </section>
  );
};

export default BlogCTASection;
