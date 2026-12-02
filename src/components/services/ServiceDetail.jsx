import React from 'react';
import { useParams } from 'react-router-dom';
import { subServicesContent } from '../../data/servicesData';
import { motion } from 'framer-motion';

const ServiceDetail = () => {
  const { serviceSlug } = useParams();
  const content = subServicesContent[serviceSlug];

  if (!content) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0a0a0a] text-white font-mono uppercase tracking-tighter">
        <h1 className="border-l-2 border-green-500 pl-4 animate-pulse">Service Not Found</h1>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-green-500 selection:text-black">

      {/* 1. ULTRA HERO SECTION */}
<section className="-mt-20 py-12 md:py-40 px-6 md:px-8 lg:px-0 max-w-7xl mx-auto">
          <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <video
            autoPlay loop muted playsInline
            key={content.videoSrc}
            poster={content.poster}
            className="w-full h-full object-cover opacity-60"
          >
            <source src={content.videoSrc} type="video/mp4" />
          </video>
        </motion.div>

        <div className="absolute inset-0 z-10 bg-linear-to-b from-transparent via-[#0a0a0a]/40 to-[#0a0a0a]"></div>
        <div className="absolute inset-0 z-10 bg-linear-to-r from-[#0a0a0a] via-transparent to-transparent opacity-80"></div>

        <div className="relative z-20 px-6 md:px-8 lg:px-0 mx-auto w-full max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px w-12 bg-green-500"></span>
              <span className="text-green-500 font-bold uppercase tracking-[0.4em] text-xs">
                {content.subtitle}
              </span>
            </div>

            <h1 className="lg:text-8xl font-black mb-8 tracking-tight leading-[0.9] uppercase italic">
              {content.title.split(' ')[0]} <br />
              <span className="text-transparent stroke-text">{content.title.split(' ')[1]}</span>
            </h1>

            <p className="text-gray-400 max-w-xl mx-auto leading-relaxed font-light text-lg">
              {content.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-30 left-1/2 -translate-x-1/2 z-20 text-gray-500 text-xs tracking-widest uppercase rotate-90 origin-left"
        >
          Scroll →
        </motion.div>
      </section>

      {/* 2. BENTO-STYLE CONTENT SECTION */}
      <section className="py-12 md:py-10 px-6 md:px-8 lg:px-0 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Side: Overview */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
<h2 className="text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-bold mb-8 leading-tight">
  Crafting digital <br /> excellence.
</h2>            <p className="text-gray-400 leading-relaxed mb-8">
              {content.details}
            </p>
            <div className="p-6 border border-gray-800 bg-white/5 backdrop-blur-sm rounded-sm">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Primary Stack</p>
              <p className="text-xl font-mono text-green-500">{content.primaryStack}</p>
            </div>
          </motion.div>

          {/* Right Side: Capabilities Grid - Dynamically Passed Data */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {content.features?.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, borderColor: '#22c55e' }}
                className="group p-8 border border-gray-800 bg-[#0d0d0d] transition-all duration-300 flex flex-col justify-between min-h-62.5"
              >
                <div>
                  <span className="text-green-500 text-xs font-mono mb-6 block">0{index + 1} //</span>
                  <h5 className=" font-bold mb-4 uppercase tracking-tighter">{feature.name}</h5>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.desc}
                  </p>
                </div>
                <div className="h-1 w-0 bg-green-500 group-hover:w-full transition-all duration-500 mt-6"></div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* NEW PREMIUM PILLARS SECTION */}
      <section className=" px-6 md:px-8 lg:px-0 bg-linear-to-b from-[#0a0a0a] to-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-20 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-green-500 uppercase tracking-[0.5em] mb-4">
                {content.philosophy?.tag || 'Core Philosophy'}
              </p>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter leading-tight">
                {content.philosophy?.title} <br />
                <span className="stroke-text">{content.philosophy?.titleStroke}</span>
              </h2>
            </div>
            <p className="text-gray-500 max-w-xs text-sm border-l border-gray-800 pl-6 leading-relaxed">
              {content.philosophy?.sidebar}
            </p>
          </div>

          {/* Interactive Vertical Pillar Layout */}
          <div className="grid md:grid-cols-3 border-y border-gray-900">
            {content.pillars?.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative p-12 border-x border-transparent hover:border-gray-800 transition-all duration-500 cursor-default"
              >

                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 border border-green-500/30 text-[10px] text-green-500 font-mono uppercase mb-6 rounded-full">
                    {pillar.tag}
                  </span>
                  <h4 className=" font-bold uppercase mb-6 group-hover:text-green-500 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {pillar.desc}
                  </p>
                </div>

                {/* Bottom Hover Line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-500 group-hover:w-full transition-all duration-700"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section className="py-12 border-t border-gray-900 mx-6 md:mx-20">
        <div className="max-w-2l mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
<h2 className="text-3xl md:text-4xl lg:text-4xl font-bold italic uppercase tracking-tighter">
  Ready to <br className="hidden lg:block" /> build?
</h2>         <button className="group relative cursor-pointer px-8 py-4 bg-green-500 text-black text-sm font-bold uppercase tracking-wide overflow-hidden transition-transform active:scale-95 rounded-md">
  <span className="relative z-10">Start Project →</span>
  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
</button>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;