import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Terminal, CheckCircle2 } from 'lucide-react';

const BlogCTASection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-black overflow-hidden border-t border-white/5">
      {/* Background Decorative Element - Green Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-140 h-96 md:h-140 bg-green-600/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10 text-center">
        
        {/* Terminal Header Style */}
        <div className="inline-flex items-center gap-2.5 mb-8 px-5 py-2 border border-green-600/30 bg-green-600/5 backdrop-blur-sm rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          <p className="text-green-400 font-mono text-[10px] md:text-xs tracking-[0.35em] uppercase">
            Section 07 // Project Incubation &amp; Consultation
          </p>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-6">
          Ready to Build Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
            Next Digital Product?
          </span>
        </h2>

        {/* Subtext */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-10">
          Transform technical insights into high-throughput enterprise realities. Our software architects and engineers are standing by to scale your product vision.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-14">
          <Link
            to="/contact"
            className="group relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-green-500 hover:bg-green-400 text-black text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/engineering"
            className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-green-500 text-white hover:text-green-400 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-all duration-300 backdrop-blur-sm text-center"
          >
            Explore Engineering Stack
          </Link>
        </div>

        {/* System Verification Bullets */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> High-Performance MERN Engineering
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Enterprise Zero-Trust Cloud
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> End-to-End Agile Delivery
          </span>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-16 pt-8 border-t border-white/5 flex justify-center items-center gap-8 opacity-30 text-[9px] text-white font-mono uppercase tracking-[0.4em]">
          <div>System_Operational</div>
          <div className="w-px h-3 bg-white/50" />
          <div>Node_Connected: International</div>
        </div>

      </div>
    </section>
  );
};

export default BlogCTASection;
