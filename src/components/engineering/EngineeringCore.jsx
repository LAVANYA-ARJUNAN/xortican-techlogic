import React from 'react';

const EngineeringCore = () => {
  const systems = [
    {
      code: "XRT_01",
      title: "Frontend Architecture",
      tech: "React // Next.js // GSAP",
      desc: "ENGINEERING SMOOTH, HIGH-FIDELITY INTERFACES WITH HARDWARE-ACCELERATED ANIMATIONS AND CLEAN COMPONENT LOGIC."
    },
    {
      code: "XRT_02",
      title: "Backend Core",
      tech: "Node.js // Express // MongoDB",
      desc: "ROBUST API DEVELOPMENT FEATURING SCALABLE DATABASE SCHEMAS AND SECURE DATA PIPELINES FOR GLOBAL TRAFFIC."
    },
    {
      code: "XRT_03",
      title: "Logic & Automation",
      tech: "FastAPI // Python // LangGraph",
      desc: "INTEGRATING INTELLIGENT WORKFLOWS AND AI MODULES TO AUTOMATE COMPLEX BUSINESS PROCESSES WITH PRECISION."
    }
  ];

  return (
    <section className="bg-[#030303] py-12 px-6 md:px-10 relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-6xl mb-24">
          <p className="text-green-500 font-mono text-xs tracking-[0.5em] uppercase mb-4">Architecture.v2</p>
          <h2 className=" text-4xl font-black text-white uppercase tracking-tighter leading-none mb-2">
            Building The <br /> <span className="text-gray-600">Infrastructure.</span>
          </h2>
          <div className="h-1 w-20 bg-green-600"></div>
        </div>

        {/* System Rows */}
        <div className="space-y-0">
          {systems.map((sys, index) => (
            <div key={index} className="group border-t border-white/5 py-12 flex flex-col md:flex-row gap-8 items-start transition-all hover:bg-white/2">
              {/* Technical Code */}
              <div className="w-32">
                <span className="text-green-600 font-mono text-xs font-bold tracking-widest">{sys.code}</span>
              </div>

              {/* Title & Tech Stack */}
              <div className="md:w-1/3">
                <h3 className="text-2xl font-bold text-white uppercase tracking-widest mb-2 group-hover:text-green-400 transition-colors">
                  {sys.title}
                </h3>
                <p className="text-green-500/60 font-mono text-[10px] uppercase tracking-widest">
                  {sys.tech}
                </p>
              </div>

              {/* Description */}
              <div className="md:w-1/2">
                <p className="text-gray-500 text-xs md:text-sm uppercase tracking-[0.2em] leading-loose">
                  {sys.desc}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="ml-auto hidden lg:block">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-green-600 transition-all">
                   <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Border */}
        <div className="border-t border-white/5"></div>
      </div>
    </section>
  );
};

export default EngineeringCore;