
import React from 'react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote:
      "Xortican didn't just build our platform — they engineered a competitive weapon. The speed and quality were unprecedented.",
    name: 'Arjun Mehta',
    role: 'CTO, NexaTrade',
    image: '../src/assets/portfolio/client-1.png',
  },
  {
    quote:
      "The design system Xortican built for us unified 12 product teams overnight. It's the foundation our entire product org now runs on.",
    name: 'Priya Nair',
    role: 'Head of Product, Luminary',
    image: '../src/assets/portfolio/client-2.png',
  },
  {
    quote:
      'Going from 3 nines to 99.99% uptime felt impossible — until Xortican rebuilt our cloud architecture. Flawless execution.',
    name: 'David Chen',
    role: 'VP Engineering, CloudShield',
    image: '../src/assets/portfolio/client-3.png',
  },
];

const PortfolioTestimonials = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#0a0a0a] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-green-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">

        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4"
          >
            Client Voices
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-black text-white uppercase tracking-tight"
          >
            What Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              Clients
            </span>{' '}
            Say
          </motion.h3>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm p-8 hover:border-green-500/30 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.15)] transition-all duration-500"
            >
              {/* Quote Mark */}
              <div className="text-6xl font-black text-green-500/20 leading-none mb-6 group-hover:text-green-500/40 transition-colors duration-500">
                "
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-8 italic">
                {item.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-green-500/30"
                  loading="lazy"
                />

                <div>
                  <p className="text-white text-sm font-bold">
                    {item.name}
                  </p>
                  <p className="text-gray-600 text-[10px] uppercase tracking-widest">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-green-500/0 group-hover:border-green-500/60 transition-all duration-500" />

              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-green-500/0 group-hover:border-green-500/60 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
};

export default PortfolioTestimonials;
