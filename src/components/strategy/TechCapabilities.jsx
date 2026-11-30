import React from 'react';

const TechCapabilities = () => {
  const stack = [
    { name: "React / Next.js", type: "Frontend Core" },
    { name: "Node.js", type: "Runtime Environment" },
    { name: "FastAPI / Python", type: "AI & Logic" },
    { name: "MongoDB", type: "Data Architecture" },
    { name: "GSAP", type: "Motion Systems" },
    { name: "Tailwind", type: "UI Framework" }
  ];

  return (
    <section className="bg-black py-12 md:py-20 px-6 md:px-8 lg:px-0 border-y border-white/5">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Left Side: Description */}
          <div className="w-full md:w-1/3">
            <h2 className=" font-black text-white uppercase tracking-tighter mb-4">
              The Xortican <br /> <span className="text-green-500">Stack.</span>
            </h2>
            <p className="text-gray-500 text-xs uppercase tracking-widest leading-loose">
              Strategy is only as good as the tools used to build it. We leverage modern, 
              high-performance frameworks to ensure your architecture is future-proof.
            </p>
          </div>

          {/* Right Side: Tech Pills */}
          <div className="w-full md:w-2/3 flex flex-wrap gap-3 justify-start md:justify-end">
            {stack.map((tech, i) => (
              <div 
                key={i} 
                className="px-6 py-4 border border-white/10 bg-[#0a0a0a] group hover:border-green-600 transition-all duration-300"
              >
                <p className="text-green-500 font-mono text-[10px] mb-1">{tech.type}</p>
                <p className="text-white font-bold uppercase tracking-widest text-xs">{tech.name}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default TechCapabilities;