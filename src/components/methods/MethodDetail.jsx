import React from 'react';
import { useParams } from 'react-router-dom';
import { methodsContent } from '../../data/methodsData';
import { motion } from 'framer-motion';

const MethodDetail = () => {
  const { methodSlug } = useParams();
  const content = methodsContent[methodSlug];

  // Fix for the "Black Screen" - check if content exists
  if (!content) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
        <h1 className="font-mono text-xs uppercase tracking-widest animate-pulse">
          Method ID: "{methodSlug}" Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 lg:flex gap-20">
        
        {/* LEFT SIDE: Sticky Title Area */}
        <div className="lg:w-1/2 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-center py-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-green-500 font-mono text-xs tracking-[0.6em] uppercase mb-4 block">
              {content.subtitle}
            </span>
            <h1 className="lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
              {content.title.split(' ')[0]} <br/>
              <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
                {content.title.split(' ')[1] || ""}
              </span>
            </h1>
            <p className="text-gray-500 text-lg max-w-md leading-relaxed font-light">
              {content.description}
            </p>
            
            {/* Minimalist Decoration */}
            <div className="mt-12 flex items-center gap-4">
               <div className="h-px w-20 bg-green-500"></div>
               <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">Core Methodology</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Scrolling Process Stages */}
        <div className="lg:w-1/2 py-20 space-y-24">
          {content.steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative pl-12 border-l border-gray-900 group"
            >
              {/* Animated Line Indicator */}
              <div className="absolute -left-px top-0 h-0 group-hover:h-full w-0.5 bg-green-500 transition-all duration-700 ease-in-out"></div>
              
              <span className="text-6xl font-black text-white/5 absolute -left-6 -top-6 select-none group-hover:text-green-500/10 transition-colors">
                {step.num}
              </span>

              <h3 className=" font-bold uppercase tracking-tight mb-4 flex items-center gap-3">
                {step.label}
                <span className="h-px w-0 group-hover:w-8 bg-green-500 transition-all duration-500"></span>
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-md max-w-sm group-hover:text-gray-300 transition-colors">
                {step.text}
              </p>

              {/* Status "Tag" */}
              <div className="mt-6 flex gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                 <span className="text-[9px] font-mono text-gray-600 uppercase tracking-tighter">System Ready</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
      
      {/* Background Subtle Gradient */}
      <div className="fixed top-0 right-0 w-125 h-125 bg-green-500/5 blur-[120px] pointer-events-none z-0"></div>
    </div>
  );
};

export default MethodDetail;