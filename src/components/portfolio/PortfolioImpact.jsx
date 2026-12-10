import { useNavigate } from 'react-router-dom';
import { AnimatedCounter, Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const STATS = [
  { label: 'Projects Delivered', value: '150+' },
  { label: 'Client Retention', value: '98%' },
  { label: 'Industries Served', value: '40+' },
  { label: 'Global Partners', value: '24' },
];

const PortfolioImpact = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        <div className="bg-white border border-[#E8ECF3] rounded-3xl p-5 sm:p-8 md:p-16 shadow-[0_12px_40px_rgba(32,43,69,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
                Impact by Numbers
              </span>

              <h2 className="text-[#202B45] text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
                Results That{' '}
                <span className="text-[#0894CC]">Speak Loudest.</span>
              </h2>

              <p className="text-[#667085] text-base md:text-lg leading-relaxed mb-8 max-w-md">
                Our track record speaks for itself. Every metric reflects a commitment to engineering excellence and measurable business impact.
              </p>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Start a Project →
              </button>
            </Reveal>

            <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
              {STATS.map((stat) => (
                <StaggerItem key={stat.label} direction="scale">
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] hover:-translate-y-1 hover:border-[#0894CC]/40 transition-all duration-300">
                    <h3 className="text-[#0894CC] text-3xl sm:text-4xl font-bold mb-2 tabular-nums">
                      <AnimatedCounter value={stat.value} />
                    </h3>
                    <p className="text-[#202B45] text-xs font-semibold uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioImpact;
