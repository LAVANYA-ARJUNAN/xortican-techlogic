import React from 'react';
import Hero from "../../assets/strategy/solutions-hero.jpg"

const SolutionHero = () => {
  return (
    <section className="relative h-[80vh] min-h-150 w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={Hero}
          alt="About Background"
          className="w-full h-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>



      {/* 3. Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full flex flex-col items-center text-center">

        {/* Solution Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Tailored Architecture
        </div>

        {/* Main Heading */}
        <h1 className="lg:text-7xl font-black text-white leading-tight uppercase">
          Precision <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            Engineered
          </span> Solutions
        </h1>

        {/* Subtext */}
        <p className="mt-8 text-gray-300 max-w-xl mx-auto md:text-lg leading-relaxed">
          From complex cloud infrastructure to bespoke enterprise software, we build the technical foundations that power industry leaders.
        </p>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
          {/* Solid Green Button */}
          <button className="px-8 py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105">
            Book a Consultation
          </button>

          {/* Invert Hover Button */}
          <button className="group relative px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden">
            <span className="relative z-10">Technical Specs</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            <span className="absolute cursor-pointer inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Technical Specs
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-black to-transparent z-10"></div>
    </section>
  );
};

export default SolutionHero;