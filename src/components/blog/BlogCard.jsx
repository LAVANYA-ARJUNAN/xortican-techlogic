import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const BlogCard = ({ article }) => {
  const navigate = useNavigate();
  const [avatarFailed, setAvatarFailed] = useState(false);

  if (!article) return null;

  const articlePath = `/blog/${article.slug}`;

  return (
    <article
      onClick={() => navigate(articlePath)}
      className="group h-full bg-[#120D24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.04)] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
    >
      <Link
        to={articlePath}
        onClick={(e) => e.stopPropagation()}
        className="block relative aspect-[16/10] w-full overflow-hidden shrink-0"
      >
        <img
          src={article.coverImage}
          alt={article.title}
          onError={(e) => {
            if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
              e.currentTarget.src = article.fallbackImage;
            }
          }}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-full bg-[#120D24]/95 border border-white/10 text-[#22D3EE] text-[10px] font-bold uppercase tracking-wider">
            {article.category}
          </span>
        </div>
      </Link>

      <div className="relative flex-1 p-7 flex flex-col justify-between bg-[#120D24]">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#9CA3AF] mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
              {article.publishedDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
              {article.readTime}
            </span>
          </div>

          <Link to={articlePath} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-white leading-snug mb-3 line-clamp-2 md:min-h-[3.5rem] group-hover:text-[#A855F7] transition-colors">
              {article.title}
            </h3>
          </Link>

          <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-3">
            {article.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {article.author?.avatar && !avatarFailed ? (
              <img
                src={article.author.avatar}
                alt={article.author.name}
                onError={() => setAvatarFailed(true)}
                className="w-7 h-7 rounded-full object-cover border border-white/10 shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-[#2D1B4E] flex items-center justify-center text-[#A855F7] text-[10px] font-bold shrink-0">
                {getInitials(article.author?.name)}
              </div>
            )}
            <span className="text-xs font-semibold text-white truncate">
              {article.author?.name}
            </span>
          </div>

          <Link
            to={articlePath}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[#A855F7] text-xs font-semibold hover:text-[#9333EA] transition-colors shrink-0"
          >
            <span>Read More</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
