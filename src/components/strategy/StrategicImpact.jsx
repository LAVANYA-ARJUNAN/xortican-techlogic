const StrategicImpact = () => {
  const metrics = [
    { label: 'Performance Increase', value: '40%', detail: 'Average Load Time Optimization' },
    { label: 'Scalability Ready', value: '10x', detail: 'Traffic Capacity Architecture' },
    { label: 'Delivery Speed', value: '2.5x', detail: 'Faster Time-to-Market Logic' },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 border-b border-[#E8ECF3]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white border border-[#E8ECF3] rounded-2xl p-8 text-center md:text-left shadow-xs hover:border-[#5279D9]/50 hover:shadow-md transition-all group"
            >
              <p className="text-[#5279D9] text-xs font-bold tracking-wider uppercase mb-4">
                {metric.label}
              </p>
              <h3 className="text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight mb-4 group-hover:text-[#5279D9] transition-colors duration-300">
                {metric.value}
              </h3>
              <div className="h-0.5 w-12 bg-[#EAF0FF] mb-5 mx-auto md:mx-0 group-hover:w-full group-hover:bg-[#5279D9] transition-all duration-500" />
              <p className="text-[#667085] text-xs font-semibold uppercase tracking-wider">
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
