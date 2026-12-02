import React from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ChevronRight, ArrowRight, ArrowDown, Clock } from 'lucide-react';
import Hero from '../../assets/strategy/main-hero.jpg';
import { BLOG_CATEGORIES } from '../../data/blogData';

const BlogHero = ({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  selectedCategory,
  onSelectCategory,
  totalArticlesCount,
  matchingArticles = [],
}) => {
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <section className="relative min-h-[78vh] lg:min-h-[85vh] w-full flex items-center py-14 md:py-20 bg-[#050505] overflow-hidden border-b border-white/5">
      {/* Background Image (matching AboutHero) */}
      <div className="absolute inset-0 z-0">
        <img
          src={Hero}
          alt="Blog Engineering Background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Professional Overlays */}
      <div className="absolute z-10 inset-0 bg-radial-at-t from-transparent via-[#050505]/65 to-[#050505]" />
      <div className="absolute z-10 inset-0 bg-linear-to-b from-[#050505]/30 via-transparent to-[#050505]" />

      {/* Subtle Ambient Green Glow */}
      <div className="absolute z-10 top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-150 h-96 md:h-150 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full relative z-20">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
            <li>
              <Link to="/" className="text-gray-300 hover:text-green-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            </li>
            <li className="text-green-400 font-bold" aria-current="page">
              Blog
            </li>
          </ol>
        </nav>

        {/* Status Badge (matching HomeHero) */}
        <div className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span>Engineering Insights &amp; Tech</span>
        </div>

        {/* Hero Headings (matching HomeHero typography & gradient) */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase lg:leading-[1.1] tracking-tight mb-6">
            Insights, Ideas &amp; <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
              Innovation
            </span>
          </h1>

          <p className="text-gray-300 text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl mb-10">
            Discover insights, ideas and the latest innovations in engineering, technology and digital solutions.
          </p>
        </div>

        {/* Search Bar & Quick Topic Filter Container */}
        <div className="max-w-2xl relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onSearchSubmit) onSearchSubmit();
            }}
            className="relative flex items-center"
          >
            <div className="absolute left-4 text-green-500 pointer-events-none">
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title, topic, or keyword..."
              aria-label="Search articles"
              className={`w-full bg-[#0C0C0C]/90 backdrop-blur-md border border-white/10 rounded-sm py-3.5 sm:py-4 pl-11 sm:pl-12 ${
                hasSearch ? 'pr-28 sm:pr-36' : 'pr-24 sm:pr-28'
              } text-xs sm:text-sm md:text-base text-white placeholder-gray-400 focus:outline-none focus:border-green-500/60 focus:shadow-[0_0_20px_rgba(34,197,94,0.15)] transition-all shadow-xl`}
            />

            {hasSearch && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-22 sm:right-28 text-gray-400 hover:text-white p-1.5 transition-colors cursor-pointer"
                title="Clear search"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button
              type="submit"
              className="absolute right-1.5 sm:right-2 bg-green-500 hover:bg-green-400 text-black px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Live Search Results Preview Bar */}
          {hasSearch && (
            <div className="mt-2 bg-[#0C0C0C]/95 backdrop-blur-xl border border-green-500/40 rounded-sm shadow-[0_20px_40px_-15px_rgba(34,197,94,0.25)] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-3 text-xs">
                <span className="text-gray-300 font-medium">
                  {matchingArticles.length > 0 ? (
                    <>
                      Found <span className="text-green-400 font-bold">{matchingArticles.length}</span>{' '}
                      {matchingArticles.length === 1 ? 'article' : 'articles'}
                      {selectedCategory !== 'All Articles' ? ` in ${selectedCategory}` : ''}
                    </>
                  ) : (
                    <span className="text-red-400 font-medium">
                      No matching articles found for &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  )}
                </span>
                {matchingArticles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSearchSubmit && onSearchSubmit()}
                    className="inline-flex items-center gap-1 text-green-400 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                  >
                    <span>Jump to Grid</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {matchingArticles.length > 0 ? (
                <ul className="divide-y divide-white/5 max-h-64 overflow-y-auto">
                  {matchingArticles.slice(0, 4).map((art) => (
                    <li key={art.id}>
                      <Link
                        to={`/blog/${art.slug}`}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/5 transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white group-hover:text-green-400 transition-colors truncate">
                            {art.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-400 font-medium">
                            <span className="text-green-400 font-bold uppercase tracking-wider">{art.category}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {art.readTime}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 flex items-center justify-between text-xs text-gray-400">
                  <span>Try clearing search or switching category.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSelectCategory && onSelectCategory('All Articles');
                    }}
                    className="text-green-400 hover:text-white font-bold uppercase tracking-wider underline cursor-pointer shrink-0 ml-3"
                  >
                    Reset All
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Quick Topic Filters (All 6 Categories Synced) */}
          <div className="flex flex-wrap items-center gap-2 mt-5 text-xs">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mr-1">
              Topics:
            </span>
            {BLOG_CATEGORIES.map((tag) => {
              const isActive = selectedCategory === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectCategory && onSelectCategory(tag)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer backdrop-blur-md ${
                    isActive
                      ? 'bg-green-500 text-black border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.35)]'
                      : 'bg-black/50 text-gray-300 border-white/10 hover:border-green-500/50 hover:text-green-400'
                  }`}
                >
                  {tag === 'All Articles' ? 'All' : tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Stats Bar (matching Home ImpactSection style) */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl">
          <div className="group">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
              Knowledge Hub
            </p>
            <p className="text-base md:text-lg font-black text-white group-hover:text-green-400 transition-colors flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              {totalArticlesCount || 7} In-Depth Articles
            </p>
          </div>
          <div className="group">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
              Core Disciplines
            </p>
            <p className="text-base md:text-lg font-black text-white group-hover:text-green-400 transition-colors">
              6 Tech Verticals
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 group">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
              Cadence
            </p>
            <p className="text-base md:text-lg font-black text-green-400">
              Weekly Insights
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
