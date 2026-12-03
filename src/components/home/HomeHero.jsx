import React from 'react';
import HomeHeroImg from '../../assets/home/v_mp_.mp4'
import HomeHeroPoster from '../../assets/home/HomeHeroPoster.png'

const HomeHero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* 1. Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={HomeHeroPoster}
        className="absolute z-0 inset-0 w-full h-full object-cover"
      >
        <source
          src={HomeHeroImg}
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* 2. Dark Overlay */}
      <div className="absolute z-10 inset-0 bg-black/60 backdrop-blur-[2px]"></div>

      {/* Top Contact Info */}
      <div className="relative z-30 w-full px-4 py-3 sm:px-6 sm:py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-green-400 text-sm sm:text-base md:text-xl font-black tracking-wide text-center">
          <a href="tel:+918531073444" className="hover:text-green-300 transition-colors cursor-pointer drop-shadow-md">
            Contact :+91 85310 73444
          </a>
          <a href="mailto:info@xorticantechnologies.com" className="hover:text-green-300 transition-colors cursor-pointer mt-1 sm:mt-0 drop-shadow-md">
            Email: @xorticantechnologies.com
          </a>
        </div>
      </div>

      {/* 3. Content Container */}
      <div className="relative z-20 flex-1 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 py-6 sm:py-12 w-full flex flex-col items-center justify-center text-center">

        {/* Innovation Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Next-Gen Solutions
        </div>

        {/* Main Heading */}
        {/* Added text-4xl for mobile and adjusted leading */}
        <h1 className="lg:text-6xl font-black text-white lg:leading-[1.1]">
          ENGINEERING <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            DIGITAL
          </span> EXCELLENCE
        </h1>

        {/* Subtext */}
        <h6 className="mt-4 sm:mt-8 text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Xortican delivers high-performance software and strategic innovation to help your business dominate the digital landscape.
        </h6>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 w-full sm:w-auto">
          <button className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105 ">
            Explore Services
          </button>

          <button className="group relative w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden">
            <span className="relative z-10">Our Portfolio</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            <span className="absolute cursor-pointer inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Our Portfolio
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;