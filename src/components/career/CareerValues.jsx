import { motion } from 'framer-motion';
import { culturePillars } from '../../data/careersData';

const CareerValues = () => {
  return (
    <section id="culture" className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header - Matching Home Page DynamicServiceHero */}
        <div className="mb-16 md:mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
          >
            Culture & Ethos
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl"
          >
            Built For <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Builders</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            We discarded legacy bureaucracy to create an engineering sanctuary where exceptional talent has the space and trust to build extraordinary software.
          </motion.p>
        </div>

        {/* 2-Column Card Grid - Matching Home Card Colors, Borders, & Hover Lift Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {culturePillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] transition-all duration-500 p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                    {pillar.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                  {pillar.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Decorative Number - Exact match with DynamicServiceHero */}
              <div className="absolute bottom-4 right-6 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500 select-none">
                {pillar.number}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CareerValues;
