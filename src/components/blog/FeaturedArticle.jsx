import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Clock, User } from 'lucide-react';

const FeaturedArticle = ({ article }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const navigate = useNavigate();

  if (!article) return null;

  const articlePath = `/blog/${article.slug}`;

  return (
    <section className="py-16 md:py-24 bg-[#050505] border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        {/* Section Header (matching Home DynamicServiceHero) */}
        <div className="mb-12 md:mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
              Spotlight Feature
            </p>
            <h2 className="font-black text-white uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Featured <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Article</span>
            </h2>
          </div>
          <span className="text-gray-500 text-xs font-bold uppercase tracking-widest hidden sm:inline-block shrink-0 whitespace-nowrap">
            Edition // 2026
          </span>
        </div>

        {/* Featured Card Wrapper (Home container hover style) */}
        <div
          onClick={() => navigate(articlePath)}
          className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] transition-all duration-500 cursor-pointer"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            {/* Image Column */}
            <div className="lg:col-span-7 relative overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] bg-[#0C0C0C]">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              <img
                src={article.coverImage}
                alt={article.title}
                onError={(e) => {
                  if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
                    e.currentTarget.src = article.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-transparent opacity-80 lg:hidden pointer-events-none z-10" />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0C0C0C]/80 pointer-events-none z-10" />

              {/* Category & Featured Badges Over Image */}
              <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500 text-black text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
                <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                  {article.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 xl:p-12 flex flex-col justify-between bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C] relative">
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-gray-400 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-green-500" />
                    {article.publishedDate}
                  </span>
                  <span className="text-gray-600">•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-green-500" />
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl xl:text-4xl font-black text-white leading-snug mb-4 group-hover:text-green-400 transition-colors duration-300">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                  {article.shortDescription}
                </p>
              </div>

              {/* Bottom Row: Author & Action Button */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-5 relative z-10">
                {/* Author Info */}
                <div className="flex items-center gap-3 min-w-0">
                  {article.author.avatar && !avatarFailed ? (
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      onError={() => setAvatarFailed(true)}
                      className="w-10 h-10 rounded-full object-cover border border-green-500/40 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center text-green-400 shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white leading-none mb-1 truncate">
                      {article.author.name}
                    </p>
                    <p className="text-xs text-gray-400 font-medium truncate">
                      {article.author.role}
                    </p>
                  </div>
                </div>

                {/* Read Button (matching HomeHero primary green button) */}
                <Link
                  to={articlePath}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto lg:w-full xl:w-auto px-7 py-3.5 bg-green-500 text-black text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-green-400 transition-all hover:scale-105 whitespace-nowrap shrink-0"
                >
                  <span>Read Article</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticle;
