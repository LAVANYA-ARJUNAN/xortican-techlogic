import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BlogHero from './BlogHero';
import FeaturedArticle from './FeaturedArticle';
import BlogCategoriesSection from './BlogCategoriesSection';
import BlogCard from './BlogCard';
import BlogHighlightsSection from './BlogHighlightsSection';
import NewsletterSection from './NewsletterSection';
import BlogCTASection from './BlogCTASection';
import { blogArticles, BLOG_CATEGORIES } from '../../data/blogData';
import { Search, X, SearchX, Filter, RotateCcw } from 'lucide-react';

const BlogIndex = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Articles';

  const [selectedCategory, setSelectedCategory] = useState(
    BLOG_CATEGORIES.includes(initialCategory) ? initialCategory : 'All Articles'
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const articlesSectionRef = useRef(null);

  // Sync state if URL searchParams change (preserve local searchQuery unless ?q= is explicitly present)
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && BLOG_CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    } else if (!cat) {
      setSelectedCategory('All Articles');
    }
    if (searchParams.has('q')) {
      setSearchQuery(searchParams.get('q') || '');
    }
  }, [searchParams]);

  // Featured article for Section 02 Spotlight
  const featuredArticle = useMemo(() => {
    return blogArticles.find((art) => art.featured) || blogArticles[0];
  }, []);

  // Filtered articles list (strict primary category match + combined search query)
  const filteredArticles = useMemo(() => {
    return blogArticles.filter((article) => {
      // 1. Strict Category Filter check
      const matchesCategory =
        selectedCategory === 'All Articles' ||
        article.category === selectedCategory;

      // 2. Search Query check (matches title, category, keywords, author, or shortDescription)
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.shortDescription.toLowerCase().includes(q) ||
        (article.author && article.author.name.toLowerCase().includes(q)) ||
        (article.keywords && article.keywords.some((k) => k.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Scroll helper to Latest Insights grid
  const scrollToArticles = () => {
    if (articlesSectionRef.current) {
      const yOffset = -70;
      const element = articlesSectionRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Handle category selection
  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All Articles') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams, { replace: true });
    scrollToArticles();
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategory('All Articles');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  // Default view condition
  const isDefaultView = selectedCategory === 'All Articles' && !searchQuery.trim();

  // Articles to show in the grid
  // In default view, shows 6 latest non-featured articles
  // In filtered or search view, shows matching articles
  const displayArticles = useMemo(() => {
    if (isDefaultView) {
      return blogArticles.filter((art) => !art.featured);
    }
    return filteredArticles;
  }, [isDefaultView, filteredArticles]);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-green-500 selection:text-black">
      
      {/* ========================================================
          SECTION 1: HERO SECTION
          ======================================================== */}
      <BlogHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={scrollToArticles}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        totalArticlesCount={blogArticles.length}
        matchingArticles={filteredArticles}
      />

      {/* ========================================================
          SECTION 2: FEATURED ARTICLE SPOTLIGHT
          ======================================================== */}
      <FeaturedArticle article={featuredArticle} />

      {/* ========================================================
          SECTION 3: INTERACTIVE TECHNICAL DOMAINS & CATEGORIES
          ======================================================== */}
      <BlogCategoriesSection
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* ========================================================
          SECTION 4: LATEST ARTICLES & RESEARCH ARCHIVE
          ======================================================== */}
      <section ref={articlesSectionRef} className="py-16 md:py-24 bg-[#0a0a0a] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/5">
            <div>
              <div className="flex items-center gap-2 text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span>Section 04 // Curated Insights</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
                Latest Insights
              </h2>
              <p className="text-gray-400 text-sm md:text-base mt-2 max-w-xl">
                Explore our latest articles, technology updates and expert insights.
              </p>
            </div>

            {/* Filter Count & Active Filters Indicator */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-gray-500">
                Displaying <span className="text-green-400 font-bold">{displayArticles.length}</span> {displayArticles.length === 1 ? 'article' : 'articles'}
              </span>
              {(selectedCategory !== 'All Articles' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 rounded-sm text-xs font-mono transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3 text-green-400" />
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Unified Filter & Search Toolbar */}
          <div className="mb-10 space-y-4">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-2.5 overflow-x-auto py-1 scrollbar-none sm:flex-wrap">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider flex items-center gap-1 mr-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-green-500" /> Filter:
                </span>

                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleSelectCategory(category)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-mono tracking-wider transition-all duration-200 shrink-0 uppercase cursor-pointer ${
                        isActive
                          ? 'bg-green-500 text-black font-black border border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                          : 'bg-[#0f0f0f] text-gray-400 border border-white/10 hover:border-gray-500 hover:text-white'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0 animate-pulse"></span>}
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>

              {/* Inline Search Input (Synced with Hero Search) */}
              <div className="relative w-full sm:max-w-md xl:w-80 shrink-0">
                <Search className="w-4 h-4 text-green-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, keyword, author..."
                  aria-label="Filter articles by keyword"
                  className="w-full bg-[#0f0f0f] border border-white/10 focus:border-green-500 focus:ring-1 focus:ring-green-500 rounded-sm py-2.5 pl-10 pr-9 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search filter"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Active combined search/filter indicator */}
            {(searchQuery.trim() || selectedCategory !== 'All Articles') && (
              <div className="p-3 bg-white/5 border border-green-500/30 rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex flex-wrap items-center gap-2 text-gray-300">
                  <span>Active View:</span>
                  {selectedCategory !== 'All Articles' && (
                    <span className="px-2 py-0.5 bg-green-500/15 text-green-400 border border-green-500/30 rounded-sm">
                      Category: {selectedCategory}
                    </span>
                  )}
                  {searchQuery.trim() && (
                    <span className="px-2 py-0.5 bg-white/10 text-white border border-white/15 rounded-sm">
                      Query: &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-green-400 hover:text-white underline cursor-pointer shrink-0"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {/* Blog Cards Grid or Empty State */}
          {displayArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayArticles.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            /* Clean Empty-State Message */
            <div className="text-center py-20 px-6 bg-[#0c0c0c] border border-white/5 rounded-sm max-w-xl mx-auto my-8">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6 text-gray-400">
                <SearchX className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-3">
                No Matching Articles Found
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                We couldn't find any articles matching your search criteria or filter. Try using different keywords, checking spelling, or browsing another category.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>View All Articles</span>
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ========================================================
          SECTION 5: ENGINEERING HIGHLIGHTS & ARCHITECTURE BENCHMARKS
          ======================================================== */}
      <BlogHighlightsSection />

      {/* ========================================================
          SECTION 6: NEWSLETTER SUBSCRIPTION
          ======================================================== */}
      <NewsletterSection />

      {/* ========================================================
          SECTION 7: PROJECT INCUBATION & ENGINEERING CTA
          ======================================================== */}
      <BlogCTASection />

    </div>
  );
};

export default BlogIndex;
