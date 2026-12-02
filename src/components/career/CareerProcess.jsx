import { motion } from 'framer-motion';
import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';

const CareerProcess = () => {
  return (
    <section className="md:py-24 py-16 bg-[#050505] text-white overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header - Matching Home Page ProcessSection */}
        <div className="mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.5em] text-green-500 uppercase mb-4"
          >
            Hiring Workflow
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="xl:text-4xl lg:text-5xl md:text-4xl text-3xl font-black uppercase tracking-tighter"
          >
            The <span className="text-gray-500">Blueprint</span> to Join Us
          </motion.h3>
        </div>

        {/* 4-Column Process Grid - Straight alignment + Home card style & animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative items-stretch">
          {hiringProcessSteps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative p-6 xl:p-8 bg-[#0C0C0C] border border-white/10 rounded-sm hover:border-green-500/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.25)] transition-all duration-500 flex flex-col justify-between h-full overflow-hidden"
            >
              {/* Top Bar with Step & Duration */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-6 min-h-[2rem]">
                  <span className="text-2xl font-black text-green-400 whitespace-nowrap shrink-0">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap shrink-0">
                    <Clock size={11} className="text-green-400 shrink-0" />
                    {step.duration}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300 lg:min-h-[3.5rem]">
                  {step.title}
                </h4>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Footer matching ImpactSection dot accent */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors">
                  Phase {idx + 1} of 4
                </span>
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
              </div>

              {/* Subtle Top Scanning Accent on Hover */}
              <div className="absolute inset-x-0 top-0 h-px bg-green-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CareerProcess;
