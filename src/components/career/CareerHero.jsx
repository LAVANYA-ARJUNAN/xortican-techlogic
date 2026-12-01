import { motion } from 'framer-motion';
import Hero from '../../assets/strategy/main-hero.jpg';

const CareerHero = ({ onExploreRoles, onPitchProfile }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={Hero}
          alt="Careers at Xortican"
          className="w-full h-full object-cover object-center"
        />
        {/* 2. Dark Overlay - Exact match with HomeHero */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      </div>

      {/* 3. Content Container - Exact alignment & spacing of HomeHero */}
      <div className="relative z-20 sm:mt-0 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
        
        {/* Innovation Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Careers At Xortican
        </motion.div>

        {/* Main Heading - Exact font size, color, gradient, and leading of HomeHero */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:text-6xl font-black text-white lg:leading-[1.1]"
        >
          ENGINEERING <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            THE NEXT
          </span> FRONTIER
        </motion.h1>

        {/* Subtext - Exact h6 style of HomeHero */}
        <motion.h6
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-gray-300 max-w-2xl leading-relaxed"
        >
          Xortican delivers high-performance software and strategic innovation. Join our team of architects, engineers, and designers shaping the digital landscape.
        </motion.h6>

        {/* Action Buttons - Exact match with HomeHero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
        >
          <button
            onClick={onExploreRoles}
            className="px-8 py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105"
          >
            Explore Open Roles
          </button>

          <button
            onClick={onPitchProfile}
            className="group relative px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden cursor-pointer"
          >
            <span className="relative z-10">Pitch Your Profile</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            <span className="absolute inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Pitch Your Profile
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CareerHero;
