import { useState, useMemo, useRef } from 'react';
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
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && BLOG_CATEGORIES.includes(paramCategory) ? paramCategory : 'All Articles';
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const articlesSectionRef = useRef(null);

  const featuredArticle = useMemo(() => {
    return blogArticles.find((art) => art.featured) || blogArticles[0];
  }, []);

  const filteredArticles = useMemo(() => {
    return blogArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Articles' ||
        article.category === selectedCategory;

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

  const scrollToArticles = () => {
    if (articlesSectionRef.current) {
      const yOffset = -70;
      const element = articlesSectionRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All Articles') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams, { replace: true });
    scrollToArticles();
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const isDefaultView = selectedCategory === 'All Articles' && !searchQuery.trim();

  const displayArticles = useMemo(() => {
    if (isDefaultView) {
      return blogArticles.filter((art) => !art.featured);
    }
    return filteredArticles;
  }, [isDefaultView, filteredArticles]);

  return (
    <div className="bg-[#120D24] min-h-screen w-full overflow-x-hidden text-[#9CA3AF]">
      <BlogHero
        onExploreArticles={scrollToArticles}
        featuredSlug={featuredArticle?.slug}
      />

      <FeaturedArticle article={featuredArticle} />

      <BlogCategoriesSection
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <section ref={articlesSectionRef} className="py-16 md:py-24 bg-[#0B0816] relative border-b border-white/10">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                Curated Insights
              </span>
              <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
                Latest <span className="heading-highlight text-[#22D3EE]">Insights</span>
              </h2>
              <p className="text-[#9CA3AF] text-sm md:text-base mt-3 max-w-xl leading-relaxed">
                Explore our latest articles, technology updates and expert insights.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] whitespace-nowrap">
                Showing <span className="text-[#A855F7] font-bold">{displayArticles.length}</span>{' '}
                {displayArticles.length === 1 ? 'article' : 'articles'}
              </span>
              {(selectedCategory !== 'All Articles' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#120D24] hover:bg-[#2D1B4E] text-white hover:text-[#A855F7] border border-white/10 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3 text-[#A855F7]" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mb-12 space-y-4">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 py-1">
                <span className="text-xs font-semibold text-[#9CA3AF] flex items-center gap-1.5 mr-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-[#A855F7]" /> Filter:
                </span>

                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleSelectCategory(category)}
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#A855F7] text-white border border-[#A855F7]'
                          : 'bg-[#120D24] text-[#9CA3AF] border border-white/10 hover:border-[#A855F7]/40 hover:text-[#A855F7]'
                      }`}
                    >
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:max-w-md xl:w-80 shrink-0">
                <Search className="w-4 h-4 text-[#A855F7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, keyword, author..."
                  aria-label="Filter articles by keyword"
                  className="w-full bg-[#120D24] border border-white/10 focus:border-[#A855F7] rounded-full py-2.5 pl-10 pr-9 text-xs sm:text-sm text-white placeholder:text-[#9CA3AF] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search filter"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-white p-1 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {(searchQuery.trim() || selectedCategory !== 'All Articles') && (
              <div className="p-3.5 bg-[#120D24] border border-white/10 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-white font-medium">
                  <span className="text-[#9CA3AF] font-semibold">Active View:</span>
                  {selectedCategory !== 'All Articles' && (
                    <span className="px-3 py-0.5 bg-[#16243B] text-[#22D3EE] rounded-full font-semibold">
                      {selectedCategory}
                    </span>
                  )}
                  {searchQuery.trim() && (
                    <span className="px-3 py-0.5 bg-[#0B0816] text-white border border-white/10 rounded-full font-medium">
                      &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-[#A855F7] hover:text-[#9333EA] font-semibold underline cursor-pointer shrink-0"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {displayArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayArticles.map((article, idx) => (
                <BlogCard key={article.id} article={article} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 px-6 bg-[#120D24] border border-white/10 rounded-3xl max-w-xl mx-auto my-8">
              <div className="w-16 h-16 rounded-full bg-[#2D1B4E] flex items-center justify-center mx-auto mb-6 text-[#A855F7]">
                <SearchX className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                No Matching Articles Found
              </h3>
              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-8">
                We couldn&apos;t find any articles matching your search criteria or filter. Try using different keywords, checking spelling, or browsing another category.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#A855F7] hover:bg-[#9333EA] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>View All Articles</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <BlogHighlightsSection />
      <NewsletterSection />
      <BlogCTASection />
    </div>
  );
};

export default BlogIndex;
