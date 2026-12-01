import React from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ChevronRight, Terminal, ArrowRight, ArrowDown, Clock } from 'lucide-react';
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
    <section className="relative min-h-[78vh] lg:min-h-[85vh] w-full flex items-center py-14 md:py-20 bg-[#0a0a0a] overflow-hidden border-b border-white/5">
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
      <div className="absolute z-10 inset-0 bg-radial-at-t from-transparent via-[#0a0a0a]/65 to-[#0a0a0a]" />
      <div className="absolute z-10 inset-0 bg-linear-to-b from-[#0a0a0a]/30 via-transparent to-[#0a0a0a]" />

      {/* Subtle Ambient Green Glow */}
      <div className="absolute z-10 top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-150 h-96 md:h-150 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full relative z-20">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs md:text-sm font-mono uppercase tracking-wider text-gray-500">
            <li>
              <Link to="/" className="text-gray-400 hover:text-green-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            </li>
            <li className="text-green-400 font-semibold" aria-current="page">
              Blog
            </li>
          </ol>
        </nav>

        {/* Technical Status Badge */}
        <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 border border-white/10 bg-white/5 backdrop-blur-md rounded-full">
          <div className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </div>
          <span className="text-green-500 font-mono text-[10px] md:text-xs tracking-[0.35em] uppercase">
            XRT.INSIGHTS // ENGINEERING & TECH
          </span>
        </div>

        {/* Hero Headings */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-6">
            Insights, Ideas &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-white to-gray-400">
              Innovation
            </span>
          </h1>

          <p className="text-gray-200 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-2xl mb-10">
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
            <div className="absolute left-3.5 sm:left-4 text-green-500 pointer-events-none">
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title, topic, or keyword..."
              aria-label="Search articles"
              className={`w-full bg-[#111111]/90 backdrop-blur-md border border-white/15 rounded-sm py-3.5 sm:py-4 pl-10 sm:pl-12 ${
                hasSearch ? 'pr-28 sm:pr-36' : 'pr-24 sm:pr-28'
              } text-xs sm:text-sm md:text-base text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all shadow-xl`}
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
              className="absolute right-1.5 sm:right-2 bg-green-500 hover:bg-green-400 text-black px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-sm text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-wider transition-all active:scale-95 shadow-[0_0_12px_rgba(34,197,94,0.3)] cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Live Search Results Preview Bar */}
          {hasSearch && (
            <div className="mt-2 bg-[#0f0f0f]/95 backdrop-blur-xl border border-green-500/30 rounded-sm shadow-2xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-3 text-[11px] font-mono">
                <span className="text-gray-300">
                  {matchingArticles.length > 0 ? (
                    <>
                      Found <span className="text-green-400 font-bold">{matchingArticles.length}</span>{' '}
                      {matchingArticles.length === 1 ? 'article' : 'articles'}
                      {selectedCategory !== 'All Articles' ? ` in ${selectedCategory}` : ''}
                    </>
                  ) : (
                    <span className="text-red-400">
                      No matching articles found for &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  )}
                </span>
                {matchingArticles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSearchSubmit && onSearchSubmit()}
                    className="inline-flex items-center gap-1 text-green-400 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                  >
                    <span>Jump to Grid</span>
                    <ArrowDown className="w-3 h-3" />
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
                          <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-green-400 transition-colors truncate">
                            {art.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono text-gray-400">
                            <span className="text-green-400 uppercase">{art.category}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />
                              {art.readTime}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-green-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Try clearing search or switching category.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSelectCategory && onSelectCategory('All Articles');
                    }}
                    className="text-green-400 hover:text-white underline cursor-pointer shrink-0 ml-3"
                  >
                    Reset All
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Quick Topic Filters (All 6 Categories Synced) */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-4 text-xs">
            <span className="text-gray-300 font-mono uppercase tracking-wider text-[10px] sm:text-[11px] flex items-center gap-1 mr-1">
              <Terminal className="w-3 h-3 text-green-500" /> Topics:
            </span>
            {BLOG_CATEGORIES.map((tag) => {
              const isActive = selectedCategory === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectCategory && onSelectCategory(tag)}
                  className={`px-2.5 py-1 rounded-sm text-[10px] sm:text-[11px] font-mono transition-all duration-200 border cursor-pointer backdrop-blur-sm ${
                    isActive
                      ? 'bg-green-500 text-black font-bold border-green-400 shadow-[0_0_12px_rgba(34,197,94,0.35)]'
                      : 'bg-black/50 text-gray-300 border-white/15 hover:text-white hover:border-gray-400'
                  }`}
                >
                  {tag === 'All Articles' ? 'All' : `#${tag}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology System Metric Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl">
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest mb-1">
              Knowledge Repository
            </p>
            <p className="text-sm md:text-base font-bold text-white font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              {totalArticlesCount || 7} In-Depth Articles
            </p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest mb-1">
              Core Disciplines
            </p>
            <p className="text-sm md:text-base font-bold text-white font-mono">
              6 Technical Verticals
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest mb-1">
              Frequency
            </p>
            <p className="text-sm md:text-base font-bold text-green-400 font-mono">
              Weekly Engineering Briefs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
