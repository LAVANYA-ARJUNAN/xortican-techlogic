import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Clock, User, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const FeaturedArticle = ({ article }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const navigate = useNavigate();

  if (!article) return null;

  const articlePath = `/blog/${article.slug}`;

  return (
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10 relative overflow-hidden">
      <div className="container">
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal direction="left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              Spotlight Feature
            </span>
            <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Featured <span className="heading-highlight text-[#22D3EE]">Article</span>
            </h2>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <span className="text-[#9CA3AF] text-xs font-bold uppercase tracking-widest hidden sm:inline-block shrink-0">
              Edition // 2026
            </span>
          </Reveal>
        </div>

        <Reveal direction="scale">
          <div
            onClick={() => navigate(articlePath)}
            className="group bg-[#120D24] border border-white/10 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:border-[#A855F7]/50 hover:shadow-[0_18px_40px_rgba(168,85,247,0.12)] transition-all duration-300 cursor-pointer"
          >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            <div className="lg:col-span-7 relative overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] bg-[#0B0816]">
              <img
                src={article.coverImage}
                alt={article.title}
                onError={(e) => {
                  if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
                    e.currentTarget.src = article.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2 z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#22D3EE] text-white text-[11px] font-semibold shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-white text-[11px] font-semibold">
                  {article.category}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 xl:p-12 flex flex-col justify-between bg-[#120D24]">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#9CA3AF] mb-5">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#A855F7]" />
                    {article.publishedDate}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#A855F7]" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 group-hover:text-[#A855F7] transition-colors">
                  {article.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed mb-5">
                  {article.shortDescription}
                </p>

                {article.content?.keyTakeaways?.length > 0 && (
                  <ul className="space-y-2.5 mb-7">
                    {article.content.keyTakeaways.slice(0, 3).map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-white leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-5">
                <div className="flex items-center gap-3 min-w-0">
                  {article.author.avatar && !avatarFailed ? (
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      onError={() => setAvatarFailed(true)}
                      className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#2D1B4E] flex items-center justify-center text-[#A855F7] shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white leading-none mb-1 truncate">
                      {article.author.name}
                    </p>
                    <p className="text-xs text-[#9CA3AF] font-medium truncate">
                      {article.author.role}
                    </p>
                  </div>
                </div>

                <Link
                  to={articlePath}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto lg:w-full xl:w-auto px-7 py-3 bg-[#A855F7] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#9333EA] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Article</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedArticle;
