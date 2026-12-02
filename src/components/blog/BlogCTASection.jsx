import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const BlogCTASection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#050505] overflow-hidden">
      {/* Ambient Background Glow (matching Home ImpactSection) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-140 h-96 md:h-140 bg-green-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10 text-center">
        {/* Status Badge (matching HomeHero) */}
        <div className="inline-flex items-center gap-2 mb-8 px-3.5 py-1.5 border border-green-500/30 bg-green-500/10 rounded-full">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-green-400 text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.25em] uppercase">
            Project Incubation &amp; Consultation
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-6">
          Ready to Build Your <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            Next Digital Product?
          </span>
        </h2>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-12">
          Transform technical insights into high-throughput enterprise realities. Our software architects and engineers are standing by to scale your product vision.
        </p>

        {/* Action Buttons (matching HomeHero primary + slide-up secondary button) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-green-500 text-black font-bold text-sm rounded-sm hover:bg-green-400 transition-all hover:scale-105 text-center"
          >
            Start a Project
          </Link>

          <Link
            to="/engineering"
            className="group relative w-full sm:w-auto px-8 py-4 bg-transparent text-white font-bold text-sm border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden text-center"
          >
            <span className="relative z-10">Explore Engineering Stack</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold text-sm">
              Explore Engineering Stack
            </span>
          </Link>
        </div>

        {/* Verification Bullets */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-gray-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-500" /> High-Performance MERN Engineering
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-500" /> Enterprise Zero-Trust Cloud
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-500" /> End-to-End Agile Delivery
          </span>
        </div>
      </div>
    </section>
  );
};

export default BlogCTASection;
