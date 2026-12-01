import { ArrowRight, Sparkles, Mail } from 'lucide-react';

const CareerCTA = ({ onGeneralApply }) => {

  return (
    <section className="relative py-16 md:py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Top Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        <div className="relative border border-white/10 bg-white/[0.01] p-10 sm:p-16 md:p-20 overflow-hidden rounded-sm">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles size={13} />
              <span>Speculative Inquiries</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] max-w-4xl uppercase italic">
              DON’T SEE YOUR EXACT SPECIALTY? <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-green-400 to-emerald-500">
                PITCH US YOUR VISION.
              </span>
            </h2>

            <p className="mt-8 text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed font-light">
              We are constantly seeking brilliant problem-solvers, distributed systems enthusiasts, and UX perfectionists. 
              If you believe you belong at Xortican, introduce yourself.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-5 items-center">
              <button
                onClick={onGeneralApply}
                className="cursor-pointer group relative px-8 py-4 bg-green-500 text-black font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-green-400 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center gap-2"
              >
                <span>Pitch Your Profile</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="mailto:contact@xorticantechnologies.com?subject=Speculative%20Career%20Inquiry%20-%20Xortican"
                className="text-white cursor-pointer font-bold uppercase tracking-widest text-xs border-b border-white/20 pb-2 hover:border-green-500 hover:text-green-400 transition-all flex items-center gap-2"
              >
                <Mail size={14} className="text-green-400" />
                <span>Email Talent Leads</span>
              </a>
            </div>
          </div>

          {/* Large Faded Background Watermark */}
          <div className="absolute -bottom-10 -right-10 text-[10rem] md:text-[14rem] font-black text-white opacity-[0.02] select-none pointer-events-none uppercase italic">
            TALENT
          </div>
        </div>

        {/* Bottom Social Strip */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center border-t border-white/5 pt-8 gap-6 text-center sm:text-left">
          <div className="flex gap-6">
            {['LinkedIn', 'GitHub', 'Twitter / X'].map((item) => (
              <span
                key={item}
                className="text-gray-500 hover:text-green-400 text-[11px] font-mono uppercase tracking-widest transition-colors cursor-pointer"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-[10px] font-mono uppercase tracking-[0.3em]">
            Xortican Technologies // Human Capital Engineering
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
