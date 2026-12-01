import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Clock, ArrowRight, User } from 'lucide-react';

const FeaturedArticle = ({ article }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  if (!article) return null;

  return (
    <section className="py-12 md:py-16 bg-[#070707] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Label */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-green-500 font-mono text-xs font-bold tracking-[0.3em] uppercase">
              Spotlight Feature
            </span>
          </div>
          <span className="text-gray-500 text-xs font-mono hidden sm:inline-block">
            EDITION // 2026.Q4
          </span>
        </div>

        {/* Featured Card Wrapper */}
        <div className="group relative bg-[#0d0d0d] border border-white/10 hover:border-green-500/50 rounded-sm overflow-hidden transition-all duration-500">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
            
            {/* Image Column */}
            <div className="lg:col-span-7 relative overflow-hidden min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] bg-[#111111]">
              <Link to={`/blog/${article.slug}`} className="block w-full h-full">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  onError={(e) => {
                    if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
                      e.currentTarget.src = article.fallbackImage;
                    }
                  }}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-80 lg:hidden pointer-events-none" />
                <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d0d0d]/80 pointer-events-none" />
              </Link>

              {/* Category & Featured Badges Over Image */}
              <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2 z-10 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500 text-black text-xs font-bold uppercase tracking-wider rounded-sm shadow-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured
                </span>
                <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 text-gray-200 text-xs font-mono uppercase tracking-wider rounded-sm">
                  {article.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 xl:p-12 flex flex-col justify-between">
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-gray-400 mb-6">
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
                <Link to={`/blog/${article.slug}`}>
                  <h2 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-black text-white uppercase tracking-tight leading-snug group-hover:text-green-400 transition-colors duration-300 mb-5">
                    {article.title}
                  </h2>
                </Link>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                  {article.shortDescription}
                </p>
              </div>

              {/* Bottom Row: Author & Action Button */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-5">
                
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
                    <p className="text-xs text-gray-500 font-mono truncate">
                      {article.author.role}
                    </p>
                  </div>
                </div>

                {/* Read Button */}
                <Link
                  to={`/blog/${article.slug}`}
                  className="group/btn relative inline-flex items-center justify-center gap-2 w-full sm:w-auto lg:w-full xl:w-auto px-6 py-3.5 sm:py-3 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.25)] whitespace-nowrap shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>

            </div>
          </div>

          {/* Interactive Bottom Progress Hover Accent */}
          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-green-500 group-hover:w-full transition-all duration-700 ease-out" />
        </div>

      </div>
    </section>
  );
};

export default FeaturedArticle;
