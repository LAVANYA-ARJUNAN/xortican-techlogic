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
    <section className="relative py-16 md:py-24 bg-[#0B0816] border-t border-white/10 overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-[#120D24] border border-white/10 rounded-3xl p-5 sm:p-8 md:p-16 shadow-[0_12px_40px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Side: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16243B] text-[#D96E1E] text-xs font-bold uppercase tracking-widest mb-6">
                Performance Metrics
              </div>

              <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
                Engineering{' '}
                <span className="heading-highlight text-[#A855F7]">Real Impact.</span>
              </h2>

              <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8 max-w-md">
                Our technical architecture is built for extreme scale, ensuring your brand remains fast, secure, and resilient.
              </p>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-8 py-3.5 bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
              >
                Start a Project →
              </button>
            </div>

            {/* Right Side: Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0B0816] border border-white/10 hover:border-[#22D3EE]/40 transition-colors"
                >
                  <h3 className={`${idx % 2 === 1 ? 'text-[#22D3EE]' : 'text-[#A855F7]'} text-3xl sm:text-4xl font-extrabold mb-2 tabular-nums tracking-tight`}>
                    {stat.value}
                  </h3>
                  <p className="text-white text-xs font-semibold uppercase tracking-wider">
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
