import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Globe, Layers, Sparkles } from 'lucide-react';
import HeroRealImg from '../../assets/home/hero-real.jpg';
import { CountUp, HeroReveal, StaggerGrid, StaggerItem } from '../animations/Reveal';

const HERO_STATS = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '85+', label: 'Global Clients' },
  { value: '99.9%', label: 'Uptime & SLA' },
  { value: '4.9/5', label: 'Client Ratings' },
];

const CLIENT_AVATARS = [
  { initials: 'AK', bg: 'from-cyan-400 to-blue-500' },
  { initials: 'SR', bg: 'from-purple-400 to-pink-500' },
  { initials: 'MJ', bg: 'from-amber-400 to-orange-500' },
  { initials: 'DN', bg: 'from-emerald-400 to-teal-500' },
];

const StarSparkle = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`pointer-events-none text-white animate-twinkle ${className}`}
  >
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

const HomeHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('services-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-[#0B0816] pt-10 pb-14 sm:pt-14 md:pt-16 md:pb-20 overflow-hidden border-b border-white/10">
      {/* Subtle Cosmic Grid & Atmospheric Glows */}
      <div aria-hidden="true" className="absolute inset-0 cosmic-grid opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[8%] w-[360px] h-[360px] rounded-full bg-cyan-500/15 blur-[120px]"
      />

      {/* Twinkling 4-point Star Sparkles (matching template) */}
      <StarSparkle className="hidden sm:block absolute top-14 left-[6%] w-3.5 h-3.5 opacity-80" />
      <StarSparkle className="hidden sm:block absolute top-20 left-[46%] w-2.5 h-2.5 opacity-60 [animation-delay:1s]" />
      <StarSparkle className="hidden sm:block absolute top-14 right-[10%] w-6 h-6 opacity-90 [animation-delay:0.5s]" />
      <StarSparkle className="hidden md:block absolute bottom-44 left-[41%] w-3 h-3 opacity-70 [animation-delay:1.4s]" />
      <StarSparkle className="hidden md:block absolute bottom-40 right-[8%] w-3.5 h-3.5 opacity-75 [animation-delay:2s]" />
      <StarSparkle className="hidden md:block absolute bottom-10 right-[28%] w-3 h-3 opacity-60 [animation-delay:0.8s]" />

      <div className="relative z-10 container">
        {/* Main Hero Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10 xl:gap-16">
          {/* Left Content */}
          <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">
            <HeroReveal direction="down" delay={0.04} distance={18}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-purple-400/25 text-[#C084FC] text-[11px] font-semibold uppercase tracking-[0.18em] mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>INNOVATING THE DIGITAL WORLD</span>
              </div>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.12} distance={24} className="relative max-w-2xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[62px] font-extrabold text-white leading-[1.08] tracking-tight">
                Build Your{' '}
                <span className="heading-highlight">Digital</span> Future with Confidence.
              </h1>

              {/* Signature Curved Purple Brush Underline */}
              <svg
                viewBox="0 0 420 22"
                fill="none"
                aria-hidden="true"
                className="w-64 sm:w-80 md:w-96 h-4 mt-2 mx-auto lg:mx-0"
              >
                <path
                  d="M4 16C95 5 260 3 416 14"
                  stroke="url(#heroUnderlineGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="heroUnderlineGrad" x1="4" y1="16" x2="416" y2="14" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8B5CF6" />
                    <stop offset="0.55" stopColor="#A855F7" />
                    <stop offset="1" stopColor="#22D3EE" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.22} distance={22}>
              <p className="mt-5 text-[#9CA3AF] text-base md:text-lg max-w-lg leading-relaxed">
                We craft scalable web platforms, intelligent AI systems, and modern digital products with clarity, speed, and precision engineering.
              </p>
            </HeroReveal>

            {/* Primary CTA + Social Proof Pill (matching template) */}
            <HeroReveal direction="up" delay={0.32} distance={20}>
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-5">
                <button
                  type="button"
                  onClick={scrollToServices}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 cursor-pointer btn-gradient font-semibold text-sm rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-3 group"
                  aria-label="View our client projects"
                >
                  <div className="flex items-center -space-x-2.5">
                    {CLIENT_AVATARS.map((av) => (
                      <span
                        key={av.initials}
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${av.bg} border-2 border-[#0B0816] flex items-center justify-center text-[11px] font-bold text-white shadow-md transition-transform duration-200 group-hover:scale-105`}
                      >
                        {av.initials}
                      </span>
                    ))}
                    <span className="inline-flex items-center justify-center h-9 px-3 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] border-2 border-[#0B0816] text-xs font-bold text-white shadow-md group-hover:scale-105 transition-transform">
                      150+
                    </span>
                  </div>
                </Link>
              </div>
            </HeroReveal>
          </div>

          {/* Right Side — Cosmic Glassmorphic Hero Image Showcase */}
          <HeroReveal direction="scale" delay={0.18} className="w-full lg:w-[45%] flex justify-center">
            <div className="relative w-full max-w-[520px] py-4 sm:px-4">
              {/* Ambient Cosmic Glow Behind Image */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-3xl bg-gradient-to-tr from-purple-600/35 via-indigo-500/20 to-cyan-400/25 blur-3xl pointer-events-none"
              />

              {/* Main Glassmorphic Image Frame */}
              <div className="relative z-10 mx-auto w-full rounded-3xl glass-card p-2.5 sm:p-3 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.35)] overflow-hidden">
                <img
                  src={HeroRealImg}
                  alt="Modern software engineering studio displaying digital architecture and analytics"
                  className="w-full aspect-[4/3] rounded-2xl object-cover"
                />
              </div>

              {/* Floating Element 1: Web Development (Top Left) */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-1 -left-2 xl:-left-5 z-20 glass-card rounded-2xl px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.45)] animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-[#2D1B4E] text-[#C084FC] flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">
                    Web Development
                  </p>
                  <p className="text-[11px] text-[#9CA3AF] leading-tight mt-0.5">
                    Modern Web Experiences
                  </p>
                </div>
              </div>

              {/* Floating Element 2: AI & Innovation (Top Right) */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute top-6 -right-1 xl:-right-4 z-20 glass-card rounded-full px-3.5 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.45)] animate-float-reverse">
                <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span className="text-xs font-semibold text-white">
                  AI &amp; Innovation
                </span>
              </div>

              {/* Floating Element 3: Cloud Solutions (Bottom Right) */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-1 right-0 xl:-right-4 z-20 glass-card rounded-2xl px-3.5 py-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.45)] animate-float-medium">
                <div className="w-9 h-9 rounded-xl bg-[#16243B] text-[#22D3EE] flex items-center justify-center shrink-0">
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">
                    Cloud Solutions
                  </p>
                  <p className="text-[11px] text-[#9CA3AF] leading-tight mt-0.5">
                    Scalable Infrastructure
                  </p>
                </div>
              </div>

              {/* Floating Mini Pill (Bottom Left) */}
              <div className="hidden sm:inline-flex items-center gap-2 absolute bottom-3 left-0 xl:-left-4 z-20 glass-card rounded-full px-3.5 py-1.5 shadow-lg animate-float-reverse">
                <Layers className="w-3.5 h-3.5 text-[#C084FC]" />
                <span className="text-xs font-semibold text-white">Full-Stack &amp; AI</span>
              </div>
            </div>
          </HeroReveal>
        </div>

        {/* Bottom 4 Glowing Stat Cards (matching template) */}
        <StaggerGrid staggerDelay={0.06} delayChildren={0.08} className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {HERO_STATS.map((stat) => (
            <StaggerItem
              key={stat.label}
              direction="up"
              className="stat-card-glow rounded-2xl px-5 py-7 sm:py-8 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                <CountUp value={stat.value} />
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-medium text-[#A1A1AA]">
                {stat.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default HomeHero;
