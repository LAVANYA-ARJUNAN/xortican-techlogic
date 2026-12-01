import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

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

  const handleCardClick = () => {
    navigate(articlePath);
  };

  return (
    <article
      onClick={handleCardClick}
      className="group relative bg-[#0d0d0d] border border-white/10 hover:border-green-500/50 rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)] cursor-pointer"
    >
      {/* Top Section: Image & Category Badge */}
      <div className="flex-1 flex flex-col">
        <Link
          to={articlePath}
          onClick={(e) => e.stopPropagation()}
          className="block relative aspect-[16/10] overflow-hidden bg-[#161616] shrink-0"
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
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-60" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none">
            <span className="inline-block px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 text-green-400 text-[11px] font-mono uppercase tracking-wider rounded-sm font-semibold">
              {article.category}
            </span>
          </div>
        </Link>

        {/* Card Body */}
        <div className="p-6 md:p-7 flex-1 flex flex-col">
          {/* Metadata: Date & Read Time */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-gray-500 mb-3">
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

          {/* Article Title */}
          <Link to={articlePath} onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight line-clamp-2 leading-snug md:min-h-[3.5rem] group-hover:text-green-400 transition-colors duration-200 mb-3">
              {article.title}
            </h3>
          </Link>

          {/* Short Excerpt */}
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
            {article.shortDescription}
          </p>
        </div>
      </div>

      {/* Bottom Section: Author & Read More CTA */}
      <div className="mt-auto px-6 md:px-7 py-5 border-t border-white/5 flex items-center justify-between gap-3">
        {/* Author Avatar & Name */}
        <div className="flex items-center gap-2.5 min-w-0">
          {article.author?.avatar && !avatarFailed ? (
            <img
              src={article.author.avatar}
              alt={article.author.name}
              onError={() => setAvatarFailed(true)}
              className="w-7 h-7 rounded-full object-cover border border-green-500/30 shrink-0"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400 text-[10px] font-mono font-bold shrink-0">
              {getInitials(article.author?.name)}
            </div>
          )}
          <span className="text-xs font-medium text-gray-300 truncate">
            {article.author?.name}
          </span>
        </div>

        {/* Read More Button */}
        <Link
          to={articlePath}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-green-500/10 border border-green-500/30 text-xs font-bold text-green-400 hover:bg-green-500 hover:text-black group-hover:border-green-500/60 uppercase tracking-wider group/link shrink-0 transition-all duration-200"
        >
          <span>Read More</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Hover Bottom Progress Line */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-green-500 group-hover:w-full transition-all duration-500 ease-out" />
    </article>
  );
};

export default BlogCard;
