import React from 'react';
import { motion } from 'framer-motion';

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into your business ecosystem to identify gaps and opportunities. This isn't just a meeting; it's a forensic analysis of your goals.",
    details: ["Market Analysis", "User Personas", "Technical Feasibility"]
  },
  {
    number: "02",
    title: "Digital Architecture",
    description: "Before a single line of code is written, we blueprint the entire system. We map out user journeys and scalable infrastructure.",
    details: ["Wireframing", "System Design", "Cloud Mapping"]
  },
  {
    number: "03",
    title: "High-Velocity Dev",
    description: "Our engineering team builds with precision. We use agile sprints to deliver functional milestones without compromising on code quality.",
    details: ["Next.js/React", "API Integration", "Performance Tuning"]
  },
  {
    number: "04",
    title: "Quality Assurance",
    description: "Every pixel and function is stress-tested. We ensure the product is bulletproof before it ever reaches your audience.",
    details: ["Unit Testing", "Load Balancing", "UI/UX Audit"]
  }
];

const ProcessSection = () => {
  return (
    <section className=" bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header */}
        <div className="mb-8 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.5em] text-green-500 uppercase mb-4"
          >
            Our Workflow
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="xl:text-4xl lg:text-5xl md:text-4xl text-3xl font-black uppercase tracking-tighter"
          >
            The <span className="text-gray-500">Blueprint</span> to Success
          </motion.h3>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Vertical Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-linear-to-b from-green-500/50 via-gray-800 to-transparent" />

          {PROCESS_STEPS.map((step, index) => (
            <div key={step.number} className={`flex flex-col md:flex-row items-center mb-24 md:mb-40 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Text Side */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full md:w-1/2 px-4 md:px-12"
              >
                <span className="text-6xl md:text-8xl font-black text-white/5 block mb-4">
                  {step.number}
                </span>
                <h4 className="text-2xl font-bold mb-4 text-green-400">{step.title}</h4>
                <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                  {step.description}
                </p>
                <ul className="flex flex-wrap gap-3">
                  {step.details.map(detail => (
                    <li key={detail} className="text-[10px] uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full text-gray-500">
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Center Icon/Node */}
              <div className="hidden md:flex absolute left-[50%] -translate-x-1/2 w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)] z-10">
                <div className="w-full h-full animate-ping rounded-full bg-green-500 opacity-20" />
              </div>

              {/* Decorative Side (Mock UI/Code) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 mt-12 md:mt-0 px-4 md:px-12"
              >
                <div className="aspect-video bg-[#0C0C0C] border border-white/5 rounded-sm p-4 relative group hover:border-green-500/30 transition-colors duration-500">
                  {/* Mock Terminal/Code UI */}
                  <div className="flex gap-1.5 mb-4">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-3/4 bg-white/5 rounded group-hover:bg-green-500/10 transition-colors" />
                    <div className="h-2 w-1/2 bg-white/5 rounded" />
                    <div className="h-2 w-5/6 bg-white/5 rounded group-hover:bg-green-500/10 transition-colors" />
                    <div className="h-2 w-2/3 bg-white/5 rounded" />
                  </div>
                  {/* Scanning Line Effect */}
                  <div className="absolute inset-x-0 top-0 h-px bg-green-500/20 animate-[scan_3s_linear_infinite]" />
                </div>
              </motion.div>

            </div>
          ))}
        </div>

      </div>
      
      {/* Global Animation for Scan Line */}
<style>{`
  @keyframes scan {
    0% { top: 0; opacity: 0; }
    50% { opacity: 1; }
    100% { top: 100%; opacity: 0; }
  }
`}</style>
    </section>
  );
};

export default ProcessSection;