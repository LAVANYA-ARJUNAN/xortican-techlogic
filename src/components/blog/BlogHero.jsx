import { useNavigate } from 'react-router-dom';
import BlogHeroImg from '../../assets/strategy/blog-hero.jpg';
import { HeroReveal } from '../animations/Reveal';

const BlogHero = ({ onExploreArticles, featuredSlug }) => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <HeroReveal direction="down" delay={0.04} distance={18}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              Engineering Insights &amp; Tech
            </div>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.12} distance={24}>
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
              Insights, Ideas &amp;{' '}
              <span className="heading-highlight text-[#A855F7]">Innovation</span>
            </h1>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.22} distance={20}>
            <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
              Discover insights, ideas and the latest innovations in engineering, technology and digital solutions.
            </p>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.3} distance={18} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={onExploreArticles}
              className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              Explore Articles →
            </button>

            <button
              type="button"
              onClick={() => navigate(featuredSlug ? `/blog/${featuredSlug}` : '/contact')}
              className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
            >
              Featured Article
            </button>
          </HeroReveal>
        </div>

        <HeroReveal direction="right" delay={0.16} className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={BlogHeroImg}
              alt="Xortican Engineering Blog Insights"
              className="w-full aspect-[16/10] rounded-2xl object-cover"
            />
          </div>
        </HeroReveal>
      </div>
    </section>
  );
};

export default BlogHero;
