import { useNavigate } from 'react-router-dom';
import PortfolioHeroImg from '../../assets/strategy/portfolio-hero.jpg';
import { CountUp, HeroReveal } from '../animations/Reveal';

const PortfolioHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <HeroReveal direction="down" delay={0.04} distance={18}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              Live Projects &amp; Case Studies
            </div>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.12} distance={24}>
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
              Crafted With{' '}
              <span className="heading-highlight text-[#A855F7]">Precision</span>,{' '}
              Built To Last.
            </h1>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.22} distance={20}>
            <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
              Every project in our portfolio is a testament to engineering discipline and creative vision. From high-performance web apps to AI-powered platforms — we build digital products that make an impact.
            </p>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.3} distance={18} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => document.getElementById('portfolio-work')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              View All Projects →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
            >
              Start a Project
            </button>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.36} distance={16} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8 w-full">
            {[
              { val: '150+', label: 'Projects Delivered' },
              { val: '40+', label: 'Industry Verticals' },
              { val: '98%', label: 'Satisfaction' },
              { val: '24', label: 'Global Clients' },
            ].map((stat, i) => (
              <div key={i}>
                <span className="text-2xl font-extrabold text-white block">
                  <CountUp value={stat.val} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A855F7]">{stat.label}</span>
              </div>
            ))}
          </HeroReveal>
        </div>

        <HeroReveal direction="right" delay={0.16} className="lg:col-span-6">
          <div className="w-full rounded-3xl bg-[#0B0816] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] overflow-hidden aspect-[16/10]">
            <img
              src={PortfolioHeroImg}
              alt="Xortican Product Engineering Studio"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </HeroReveal>
      </div>
    </section>
  );
};

export default PortfolioHero;
