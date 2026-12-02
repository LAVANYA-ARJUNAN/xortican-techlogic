import React from 'react';
import Hero from '../../assets/strategy/main-hero.jpg';

const PortfolioHero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0a0a]">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={Hero}
          alt="Portfolio Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/75"></div>
      </div>

      {/* Professional Gradient Overlays */}
      <div className="absolute z-10 inset-0 bg-gradient-to-b from-[#0a0a0a]/20 via-transparent to-[#0a0a0a]"></div>
      <div className="absolute z-10 inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-transparent"></div>

      {/* Animated Grid Pattern */}
      <div
        className="absolute inset-0 z-10 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(34,197,94,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 py-12 lg:px-0 w-full">
        <div className="flex flex-col items-center text-center">

          {/* Label */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-0.5 bg-green-500 w-12"></div>
            <span className="text-green-400 text-sm font-bold uppercase tracking-[0.4em]">
              Our Work
            </span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Live Projects &amp; Case Studies
          </div>

          {/* Main Heading */}
          <h1 className="font-black text-white uppercase tracking-tight leading-[1.05]">
            CRAFTED WITH
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              PRECISION.
            </span>{' '}
            <span className="text-gray-500 italic font-light">BUILT TO LAST.</span>
          </h1>

          {/* Subtext */}
          <p className="mt-8 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Every project in our portfolio is a testament to engineering discipline and creative vision.
            From high-performance web apps to AI-powered platforms — we build digital products that dominate.
          </p>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            <button
              onClick={() => document.getElementById('portfolio-work')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105"
            >
              View All Projects
            </button>
            <button className="group relative px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden">
              <span className="relative z-10">Start a Project</span>
              <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
              <span className="absolute cursor-pointer inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Start a Project
              </span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-12 w-full max-w-4xl mx-auto">
            {[
              { val: '150+', label: 'Projects Delivered' },
              { val: '40+', label: 'Industry Verticals' },
              { val: '98%', label: 'Client Satisfaction' },
              { val: '24', label: 'Global Clients' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center group cursor-default hover:-translate-y-1 transition-transform duration-500"
              >
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tighter italic group-hover:text-green-400 transition-colors duration-500">
                  {stat.val}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-green-500 font-bold mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="relative w-px h-24 bg-gradient-to-b from-green-500 to-transparent">
          <div className="absolute top-0 -left-0.5 w-1.5 h-1.5 bg-green-400 rounded-full blur-sm shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
