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
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import { EyebrowLabel, HighlightWord } from '../common/SectionHeading';

const BlogIndex = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && BLOG_CATEGORIES.includes(paramCategory) ? paramCategory : 'All Articles';
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [hasFiltered, setHasFiltered] = useState(false);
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
    setHasFiltered(true);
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
    setHasFiltered(true);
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
    <div className="bg-white min-h-screen w-full overflow-x-hidden text-[#667085]">
      <BlogHero
        onExploreArticles={scrollToArticles}
        featuredSlug={featuredArticle?.slug}
      />

      <FeaturedArticle article={featuredArticle} />

      <BlogCategoriesSection
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <section ref={articlesSectionRef} className="py-16 md:py-24 bg-[#F7F9FC] relative border-b border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#E8ECF3]">
            <Reveal direction="left">
              <EyebrowLabel className="mb-4">Curated Insights</EyebrowLabel>
              <h2 className="font-heading font-bold text-[#1D2945] tracking-[-0.025em] text-[clamp(1.875rem,1.4rem+1.55vw,2.875rem)] leading-[1.15]">
                Latest <HighlightWord>Insights</HighlightWord>
              </h2>
              <p className="text-[#667085] text-sm md:text-base mt-3 max-w-xl leading-relaxed">
                Explore our latest articles, technology updates and expert insights.
              </p>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#667085] whitespace-nowrap">
                Showing <span className="text-[#0894CC] font-bold">{displayArticles.length}</span>{' '}
                {displayArticles.length === 1 ? 'article' : 'articles'}
              </span>
              {(selectedCategory !== 'All Articles' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white hover:bg-[#E6F5FB] text-[#202B45] hover:text-[#0894CC] border border-[#E8ECF3] rounded-full text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3 text-[#0894CC]" />
                  Reset
                </button>
              )}
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.1} className="mb-12 space-y-4">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-2 py-1">
                <span className="text-xs font-semibold text-[#667085] flex items-center gap-1.5 sm:mr-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-[#0894CC]" /> Filter:
                </span>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
                  {BLOG_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleSelectCategory(category)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 cursor-pointer text-center ${
                          isActive
                            ? 'bg-[#0894CC] text-white border border-[#0894CC]'
                            : 'bg-white text-[#667085] border border-[#E8ECF3] hover:border-[#0894CC]/40 hover:text-[#0894CC]'
                        }`}
                      >
                        <span>{category}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative w-full sm:max-w-md xl:w-80 shrink-0">
                <Search className="w-4 h-4 text-[#0894CC] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setHasFiltered(true);
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Filter by title, keyword, author..."
                  aria-label="Filter articles by keyword"
                  className="w-full bg-white border border-[#E8ECF3] focus:border-[#0894CC] rounded-full py-2.5 pl-10 pr-9 text-xs sm:text-sm text-[#202B45] placeholder:text-[#667085] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search filter"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#202B45] p-1 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {(searchQuery.trim() || selectedCategory !== 'All Articles') && (
              <div className="p-3.5 bg-white border border-[#E8ECF3] rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-[#202B45] font-medium">
                  <span className="text-[#667085] font-semibold">Active View:</span>
                  {selectedCategory !== 'All Articles' && (
                    <span className="px-3 py-0.5 bg-[#FFF3E8] text-[#F28533] rounded-full font-semibold">
                      {selectedCategory}
                    </span>
                  )}
                  {searchQuery.trim() && (
                    <span className="px-3 py-0.5 bg-[#F7F9FC] text-[#202B45] border border-[#E8ECF3] rounded-full font-medium">
                      &ldquo;{searchQuery.trim()}&rdquo;
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-[#0894CC] hover:text-[#0679A8] font-semibold underline cursor-pointer shrink-0"
                >
                  Clear All
                </button>
              </div>
            )}
          </Reveal>

          {displayArticles.length > 0 ? (
            <StaggerGroup
              key={`${selectedCategory}-${searchQuery}`}
              trigger={hasFiltered ? 'mount' : 'view'}
              staggerDelay={0.08}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {displayArticles.map((article, idx) => (
                <StaggerItem key={article.id} direction="up" className="h-full">
                  <BlogCard article={article} index={idx} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <div className="text-center py-20 px-6 bg-white border border-[#E8ECF3] rounded-3xl max-w-xl mx-auto my-8">
              <div className="w-16 h-16 rounded-full bg-[#E6F5FB] flex items-center justify-center mx-auto mb-6 text-[#0894CC]">
                <SearchX className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#202B45] mb-3">
                No Matching Articles Found
              </h3>
              <p className="text-[#667085] text-sm leading-relaxed mb-8">
                We couldn&apos;t find any articles matching your search criteria or filter. Try using different keywords, checking spelling, or browsing another category.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#0894CC] hover:bg-[#0679A8] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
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
