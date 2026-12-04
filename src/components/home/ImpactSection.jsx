import { useNavigate } from 'react-router-dom';

const STATS = [
  { label: 'Projects Delivered', value: '150+' },
  { label: 'Client Retention', value: '98%' },
  { label: 'Code Coverage', value: '95%' },
  { label: 'Global Partners', value: '24' },
];

const ImpactSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] border-t border-[#E8ECF3] overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-white border border-[#E8ECF3] rounded-3xl p-8 md:p-16 shadow-[0_12px_40px_rgba(32,43,69,0.05)] overflow-hidden">
          
          {/* Soft Decorative Light-Blue Shape */}
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#E6F5FB] opacity-70 pointer-events-none"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Side: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF3E8] text-[#D96E1E] text-xs font-bold uppercase tracking-widest mb-6">
                Performance Metrics
              </div>

              <h2 className="text-[#202B45] text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
                Engineering{' '}
                <span className="text-[#0894CC]">Real Impact.</span>
              </h2>

              <p className="text-[#667085] text-base md:text-lg leading-relaxed mb-8 max-w-md">
                Our technical architecture is built for extreme scale, ensuring your brand remains fast, secure, and resilient.
              </p>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Start a Project →
              </button>
            </div>

            {/* Right Side: Stats Grid */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:border-[#F28533]/40 transition-colors"
                >
                  <h3 className={`${idx % 2 === 1 ? 'text-[#F28533]' : 'text-[#0894CC]'} text-3xl sm:text-4xl font-extrabold mb-2 tabular-nums tracking-tight`}>
                    {stat.value}
                  </h3>
                  <p className="text-[#202B45] text-xs font-semibold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
