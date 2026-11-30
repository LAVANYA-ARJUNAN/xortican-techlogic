import React from 'react';

const AIDataCapabilities = () => {
  const capabilities = [
    {
      title: "Machine Learning",
      tag: "Autonomous_Logic",
      desc: "Developing custom neural architectures that adapt and evolve based on incoming data streams.",
      metric: "99.2% Accuracy"
    },
    {
      title: "Data Analytics",
      tag: "Predictive_Modeling",
      desc: "Deep-tier statistical processing to identify market shifts before they happen.",
      metric: "Real-time Sync"
    },
    {
      title: "Generative AI",
      tag: "Content_Engine",
      desc: "Leveraging LLMs and stable diffusion to automate complex creative and technical workflows.",
      metric: "Zero Latency"
    },
    {
      title: "Big Data",
      tag: "High_Volume_Ingestion",
      desc: "Architecting petabyte-scale pipelines for secure, high-speed data distribution.",
      metric: "Scalable_Node"
    }
  ];

  return (
    <section className="bg-black py-12 px-6 md:px-8 lg:px-0 md:py-22 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto">
        
        {/* Header Block */}
        <div className="mb-20">
          <p className="text-green-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-4">Core_Functions</p>
          <h2 className=" font-black text-white uppercase tracking-tighter leading-none mb-8">
            Neural <span className="text-gray-700">Capabilities.</span>
          </h2>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {capabilities.map((item, i) => (
            <div 
              key={i} 
              className="bg-[#050505] p-8 md:p-16 group hover:bg-green-950/10 transition-all duration-700 relative overflow-hidden"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex justify-between items-start mb-12">
                <span className="text-green-500 font-mono text-[9px] tracking-[0.3em] uppercase border border-green-500/20 px-3 py-1">
                  {item.tag}
                </span>
                <span className="text-gray-700 font-mono text-[10px] uppercase group-hover:text-white transition-colors">
                  {item.metric}
                </span>
              </div>

              <h3 className=" font-bold text-white uppercase tracking-tight mb-6">
                {item.title}
              </h3>
              
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed tracking-widest uppercase max-w-sm mb-12">
                {item.desc}
              </p>

              <div className="flex items-center gap-4">
                <div className="h-1px w-full bg-white/5 relative overflow-hidden">
                   <div className="absolute inset-0 bg-green-600 -translate-x-full group-hover:translate-x-[0%] transition-transform duration-700"></div>
                </div>
                <span className="text-green-500 text-xs font-mono">0{i+1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Specification Bar */}
        <div className="mt-20 flex flex-wrap justify-between items-center opacity-20 border-b border-white/10 pb-8">
           <div className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">TensorFlow_v2.0_Verified</div>
           <div className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">PyTorch_Optimized</div>
           <div className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">HuggingFace_Integrated</div>
        </div>
      </div>
    </section>
  );
};

export default AIDataCapabilities;