import { useNavigate } from 'react-router-dom';
import PortfolioHeroImg from '../../assets/strategy/portfolio-hero.jpg';

const PortfolioHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-white pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20 border-b border-[#E8ECF3]">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E6F5FB] opacity-75 pointer-events-none"
      />

      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
            Live Projects &amp; Case Studies
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
            Crafted With{' '}
            <span className="text-[#0894CC]">Precision,</span>{' '}
            Built To Last.
          </h1>

          <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
            Every project in our portfolio is a testament to engineering discipline and creative vision. From high-performance web apps to AI-powered platforms — we build digital products that dominate.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => document.getElementById('portfolio-work')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
            >
              View All Projects →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors"
            >
              Start a Project
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#E8ECF3] pt-8 w-full">
            {[
              { val: '150+', label: 'Projects Delivered' },
              { val: '40+', label: 'Industry Verticals' },
              { val: '98%', label: 'Satisfaction' },
              { val: '24', label: 'Global Clients' },
            ].map((stat, i) => (
              <div key={i}>
                <span className="text-2xl font-extrabold text-[#202B45] block">{stat.val}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0894CC]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={PortfolioHeroImg}
              alt="Xortican Portfolio Showcase"
              className="w-full aspect-[16/10] rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
