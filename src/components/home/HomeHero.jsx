import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react';
import HeroRealImg from '../../assets/home/hero-real.jpg';

const TRUST_INDICATORS = [
  { label: 'Innovation Driven', icon: Sparkles },
  { label: 'Modern Technology', icon: Cpu },
  { label: 'Scalable Solutions', icon: Layers },
];

const HomeHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('services-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-white pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-28 lg:pb-24 overflow-hidden border-b border-[#E8ECF3]">
      {/* Subtle Light-Blue Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#E6F5FB]/60 pointer-events-none"
      />

      <div className="relative z-10 container">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-10 xl:gap-16">
          {/* Left Content (~55%) */}
          <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-[11px] font-bold uppercase tracking-[0.18em] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>INNOVATING THE DIGITAL WORLD</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[56px] font-extrabold text-[#202B45] leading-[1.12] tracking-tight max-w-2xl">
              Transforming Ideas Into{' '}
              <span className="text-[#0894CC]">Powerful Digital Solutions</span>.
            </h1>

            {/* Description */}
            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              We build innovative digital experiences through intelligent technology, scalable software solutions, and modern development practices that help businesses grow.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto justify-center lg:justify-start">
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-all duration-200 shadow-[0_10px_25px_-6px_rgba(8,148,204,0.4)]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/40 transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>

            {/* Trust Indicator Row */}
            <div className="mt-10 pt-7 border-t border-[#E8ECF3] w-full max-w-xl flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-3">
              {TRUST_INDICATORS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#667085]">
                      <Icon className="w-4 h-4 text-[#0894CC] shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    {idx < TRUST_INDICATORS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#E8ECF3]"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side – Premium Technology Visual (~45%) */}
          <div className="w-full lg:w-[45%] flex justify-center">
            <div className="relative w-full max-w-[520px] py-4 sm:py-10 sm:px-6">
              {/* Subtle Architectural Grid Backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-2 sm:inset-4 rounded-3xl bg-[#F7F9FC] border border-[#E8ECF3]"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(8, 148, 204, 0.14) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Main Dominant Realistic Technology Studio Visual */}
              <div className="relative z-10 mx-auto w-full rounded-3xl bg-white border border-[#E8ECF3] p-2.5 sm:p-3 shadow-[0_24px_60px_-15px_rgba(8,148,204,0.14)] overflow-hidden">
                <img
                  src={HeroRealImg}
                  alt="Modern software engineering studio displaying digital architecture and analytics"
                  className="w-full aspect-[4/3] rounded-2xl object-cover"
                />
              </div>

              {/* Floating Element 1: Web Development (Top Left) */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-1 -left-2 xl:-left-6 z-20 bg-white border border-[#0894CC]/20 rounded-2xl px-3.5 py-2.5 shadow-[0_12px_30px_rgba(32,43,69,0.08)] animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#202B45] leading-tight">
                    Web Development
                  </p>
                  <p className="text-[11px] text-[#667085] leading-tight mt-0.5">
                    Modern Web Experiences
                  </p>
                </div>
              </div>

              {/* Floating Element 2: AI & Innovation (Top Right) */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute top-6 -right-1 xl:-right-4 z-20 bg-white border border-[#F28533]/25 rounded-full px-3.5 py-2 shadow-[0_12px_28px_rgba(32,43,69,0.08)] animate-float-reverse">
                <Sparkles className="w-3.5 h-3.5 text-[#F28533]" />
                <span className="text-xs font-semibold text-[#202B45]">
                  AI &amp; Innovation
                </span>
              </div>

              {/* Floating Element 3: Cloud Solutions (Bottom Right) */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-1 right-0 xl:-right-5 z-20 bg-white border border-[#0894CC]/20 rounded-2xl px-3.5 py-2.5 shadow-[0_12px_30px_rgba(32,43,69,0.08)] animate-float-medium">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#202B45] leading-tight">
                    Cloud Solutions
                  </p>
                  <p className="text-[11px] text-[#667085] leading-tight mt-0.5">
                    Scalable Infrastructure
                  </p>
                </div>
              </div>

              {/* Floating Element 4: Technology Stack (Bottom Left) */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute bottom-4 -left-1 xl:-left-4 z-20 bg-white border border-[#0894CC]/20 rounded-full px-3.5 py-2 shadow-[0_10px_24px_rgba(32,43,69,0.07)]">
                <Code2 className="w-3.5 h-3.5 text-[#0894CC]" />
                <span className="text-xs font-semibold text-[#202B45]">
                  Modern Tech Stack
                </span>
              </div>

              {/* Floating Element 5: Development Status (Top Center-Right) */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute -top-2 right-12 sm:right-20 z-20 bg-white border border-[#E8ECF3] rounded-full px-3 py-1.5 shadow-[0_8px_20px_rgba(32,43,69,0.07)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[11px] font-semibold text-[#202B45]">
                  Building What&apos;s Next
                </span>
              </div>

              {/* Mobile Compact Badges Row (Prevents overlap on <640px screens) */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden relative z-10">
                <div className="flex items-center gap-2 bg-white border border-[#E8ECF3] rounded-xl px-3 py-2 shadow-xs">
                  <Globe className="w-4 h-4 text-[#0894CC] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#202B45] truncate">Web Development</p>
                    <p className="text-[10px] text-[#667085] truncate">Modern Web Experiences</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white border border-[#E8ECF3] rounded-xl px-3 py-2 shadow-xs">
                  <Cloud className="w-4 h-4 text-[#F28533] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#202B45] truncate">Cloud Solutions</p>
                    <p className="text-[10px] text-[#667085] truncate">Scalable Infrastructure</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white border border-[#E8ECF3] rounded-full px-3 py-1.5 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#F28533] shrink-0" />
                  <span className="text-[11px] font-semibold text-[#202B45] truncate">AI &amp; Innovation</span>
                </div>
                <div className="flex items-center gap-2 bg-white border border-[#E8ECF3] rounded-full px-3 py-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-[11px] font-semibold text-[#202B45] truncate">Building What&apos;s Next</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
