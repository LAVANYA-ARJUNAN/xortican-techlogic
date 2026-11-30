import React from 'react';

const StrategicImpact = () => {
  const metrics = [
    { label: "Performance Increase", value: "40%", detail: "AVERAGE LOAD TIME OPTIMIZATION" },
    { label: "Scalability Ready", value: "10x", detail: "TRAFFIC CAPACITY ARCHITECTURE" },
    { label: "Delivery Speed", value: "2.5x", detail: "FASTER TIME-TO-MARKET LOGIC" }
  ];

  return (
    <section className="bg-black py-12 md:py-22 px-6 md:px-8 lg:px-0 border-b border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center md:text-left group">
              <p className="text-green-500 font-mono text-[10px] tracking-[0.4em] uppercase mb-4">
                {metric.label}
              </p>
              <h1 className=" lg:text-8xl font-black text-white tracking-tighter mb-4 group-hover:text-green-600 transition-colors duration-500">
                {metric.value}
              </h1>
              <div className="h-0.5 w-12 bg-white/20 mb-6 group-hover:w-full group-hover:bg-green-600 transition-all duration-700"></div>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategicImpact;