import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const BlogCard = ({ article, index }) => {
  const navigate = useNavigate();
  const [avatarFailed, setAvatarFailed] = useState(false);

  if (!article) return null;

  const articlePath = `/blog/${article.slug}`;
  const displayNumber = typeof index === 'number' ? `0${index + 1}` : null;

  return (
    <article
      onClick={() => navigate(articlePath)}
      className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] transition-all duration-500 flex flex-col cursor-pointer"
    >
      {/* Image Section (matching Home DynamicServiceHero) */}
      <Link
        to={articlePath}
        onClick={(e) => e.stopPropagation()}
        className="block relative aspect-[16/10] w-full overflow-hidden shrink-0"
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img
          src={article.coverImage}
          alt={article.title}
          onError={(e) => {
            if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
              e.currentTarget.src = article.fallbackImage;
            }
          }}
          loading="lazy"
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
            {article.category}
          </span>
        </div>
      </Link>

      {/* Content Section (matching Home DynamicServiceHero) */}
      <div className="relative flex-1 p-7 md:p-8 flex flex-col justify-between bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C]">
        <div>
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-green-500 shrink-0" />
              {article.publishedDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-green-500 shrink-0" />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <Link to={articlePath} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl md:text-2xl font-black text-white leading-snug mb-3 line-clamp-2 md:min-h-[3.75rem] group-hover:text-green-400 transition-colors duration-300">
              {article.title}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
            {article.shortDescription}
          </p>
        </div>

        {/* Bottom Author & Read More Link */}
        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2.5 min-w-0">
            {article.author?.avatar && !avatarFailed ? (
              <img
                src={article.author.avatar}
                alt={article.author.name}
                onError={() => setAvatarFailed(true)}
                className="w-7 h-7 rounded-full object-cover border border-green-500/30 shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400 text-[10px] font-bold shrink-0">
                {getInitials(article.author?.name)}
              </div>
            )}
            <span className="text-xs font-medium text-gray-300 truncate">
              {article.author?.name}
            </span>
          </div>

          <Link
            to={articlePath}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider hover:text-green-400 group-hover:text-green-400 transition-colors shrink-0"
          >
            <span>Read More</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Decorative Number (matching Home DynamicServiceHero) */}
        {displayNumber && (
          <div className="absolute bottom-3 right-4 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
            {displayNumber}
          </div>
        )}
      </div>
    </article>
  );
};

export default BlogCard;
