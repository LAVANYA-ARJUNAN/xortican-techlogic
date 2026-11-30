import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Fronend from "../../assets/course/Frontend.jpg"
import uiuxdesign from "../../assets/course/UIUX.jpg"
import Appdev from "../../assets/course/App Development.jpg"
import AI from "../../assets/course/AI&ML.jpg"
import Cloud from "../../assets/course/Cloud Computing .jpg"

const SERVICES_DATA = [
  {
    id: 1,
    category: "Engineering",
    title: "Frontend Development",
    description: "We create modern, responsive, and engaging user interfaces that deliver seamless experiences across all devices and browsers.",
    image: Fronend,
    link: "/services/frontend-development",
    initialX: -100
  },
  {
    id: 2,
    category: "Creative",
    title: "UI/UX Designing",
    description: "Pixel-perfect interfaces designed to convert. We focus on high-end aesthetics and seamless user journeys.",
    image: uiuxdesign,
    link: "/services/uiux-design",
    initialX: 100
  },
  {
    id: 3,
    category: "Mobile",
    title: "App Development",
    description: "Native and cross-platform mobile solutions that provide seamless performance across iOS and Android.",
    image: Appdev,
    link: "/services/mobile-apps",
    initialX: -100
  },
  {
    id: 4,
    category: "Intelligence",
    title: "AI Integration",
    description: "Empowering businesses with custom AI models and automated workflows to stay ahead of the curve.",
    image: AI,
    link: "/services/machine-learning",
    initialX: 100
  },
  {
    id: 5,
    category: "Infrastructure",
    title: "Cloud Solutions",
    description: "Architecting resilient, secure, and auto-scaling cloud environments using AWS and Google Cloud for maximum uptime.",
    image: Cloud,
    link: "/services/cloud-architecture",
    initialX: -100
  },
  {
    id: 6,
    category: "Identity",
    title: "Brand Strategy",
    description: "Defining digital identities that resonate. From logo systems to brand voice, we build the foundation for market authority.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format&fit=crop",
    link: "/services/brand-identity",
    initialX: 100
  }
];

const DynamicServiceHero = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  // Show 3 items initially, or all 6 if button is clicked
  const visibleServices = showAll ? SERVICES_DATA : SERVICES_DATA.slice(0, 3);

  return (
    <section className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">

        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
          >
            What We Do
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-black text-white uppercase tracking-tight text-6xl md:text-5xl"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Expertise</span>
          </motion.h1>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, index) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                onClick={() => navigate(service.link)}
                className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] transition-all duration-500 flex flex-col h-[450px] cursor-pointer"
              >
                {/* Image Section */}
                <div className="relative w-full h-1/2 overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                      {service.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="relative h-1/2 p-8 flex flex-col justify-between bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C]">
                  <div>
                    <h3 className="text-2xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link to={service.link} className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider hover:text-green-400 transition-colors">
                      Learn More
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>

                  {/* Decorative Number */}
                  <div className="absolute bottom-4 right-4 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
                    0{index + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View More Button */}
        {!showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-16 flex justify-center"
          >
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-green-500 hover:text-green-400 transition-all duration-300 flex items-center gap-3"
            >
              View All Expertise
              <span className="text-xl">↓</span>
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default DynamicServiceHero;