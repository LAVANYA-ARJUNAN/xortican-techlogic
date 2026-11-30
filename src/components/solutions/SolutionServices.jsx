import React from 'react';
import { Cpu, Globe, ShieldCheck, Zap } from 'lucide-react'; // Using lucide-react for consistent icons

const services = [
  {
    title: "Cloud Infrastructure",
    description: "High-availability server architectures designed for zero-latency global scaling.",
    icon: <Globe className="w-8 h-8 text-green-400" />,
  },
  {
    title: "Performance Optimization",
    description: "Deep-level code audits and database tuning to ensure lightning-fast load times.",
    icon: <Zap className="w-8 h-8 text-green-400" />,
  },
  {
    title: "Enterprise Security",
    description: "End-to-end encryption and compliance-ready security protocols for sensitive data.",
    icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
  },
  {
    title: "Custom AI Integration",
    description: "Deploying proprietary LLMs and machine learning models into your existing workflow.",
    icon: <Cpu className="w-8 h-8 text-green-400" />,
  },
];

const SolutionServices = () => {
  return (
    <section className="py-12 md:py-22 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header Area */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <p className="text-sm font-bold tracking-[0.3em] text-green-500 uppercase mb-4">
              Core Capabilities
            </p>
            <h3 className=" font-black text-white leading-tight">
              SOLVING COMPLEX <br /> 
              <span className="text-gray-500">ENGINEERING CHALLENGES</span>
            </h3>
          </div>
          <p className="text-gray-400 md:text-lg lg:border-l lg:border-white/10 lg:pl-12">
            We don't just build apps; we architect ecosystems. Our approach combines 
            battle-tested engineering with the latest innovations in digital scalability.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative p-8 bg-white/5 border border-white/10 rounded-sm hover:border-green-500/50 transition-all duration-500"
            >
              {/* Icon & Glow Effect */}
              <div className="relative z-10 mb-6 inline-block p-3 bg-black rounded-sm border border-white/5 group-hover:border-green-500/30 transition-colors">
                {service.icon}
              </div>
              
              <h5 className="relative z-10  font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                {service.title}
              </h5>
              <p className="relative z-10 text-gray-400 leading-relaxed">
                {service.description}
              </p>

              {/* Subtle background hover flare */}
              <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SolutionServices;