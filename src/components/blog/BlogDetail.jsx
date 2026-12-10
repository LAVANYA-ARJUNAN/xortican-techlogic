import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogArticles } from '../../data/blogData';
import BlogCard from './BlogCard';
import NewsletterSection from './NewsletterSection';
import { EditorialHeroShell, HeroBreadcrumbs } from '../common/PageHero';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Copy,
  Check,
  Quote,
  CheckCircle,
  Sparkles,
  BookOpen,
} from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const [failedAvatarSlug, setFailedAvatarSlug] = useState(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  // Find the current article by slug
  const article = blogArticles.find((art) => art.slug === slug);
  const avatarFailed = failedAvatarSlug === slug;

  // If article not found
  if (!article) {
    return (
      <div className="bg-[#F7F9FC] min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-red-200 bg-red-50 text-red-600 text-xs font-semibold uppercase tracking-wider rounded-full mb-6">
          <span>Error 404 — Article Missing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
          Article Not Found
        </h1>
        <p className="text-[#667085] max-w-md mb-8 text-sm sm:text-base">
          The requested engineering article could not be located. It may have been archived or moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Blog Hub</span>
        </Link>
      </div>
    );
  }

  // Related Articles (3 related articles, prioritizing matching category/secondary categories, excluding current)
  const relatedArticles = blogArticles
    .filter((a) => a.id !== article.id)
    .sort((a, b) => {
      const aMatches =
        a.category === article.category ||
        (a.secondaryCategories && a.secondaryCategories.includes(article.category));
      const bMatches =
        b.category === article.category ||
        (b.secondaryCategories && b.secondaryCategories.includes(article.category));
      if (aMatches && !bMatches) return -1;
      if (!aMatches && bMatches) return 1;
      return 0;
    })
    .slice(0, 3);

  // Share handlers
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent(`"${article.title}" via @XorticanTech`);
    const url = encodeURIComponent(currentUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(currentUrl);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="bg-white min-h-screen w-full overflow-x-hidden text-[#667085] selection:bg-[#079BD0] selection:text-white">
      {/* 1. Header Banner & Breadcrumbs */}
      <EditorialHeroShell compact className="bg-[#FAFBFD]">
        <header>
          <HeroBreadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: article.title, accent: true },
            ]}
          />

          {/* Category Badge & Status */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Link
              to={`/blog?category=${encodeURIComponent(article.category)}`}
              className="px-4 py-1.5 bg-[#FFF4EC] border border-[#FF8738]/25 text-[#DF6719] text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#FF8738] hover:text-white transition-colors"
            >
              {article.category}
            </Link>
            {article.featured && (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FF8738] text-white text-xs font-semibold uppercase tracking-wider rounded-full">
                <Sparkles className="w-3 h-3" />
                Featured Article
              </span>
            )}
          </div>

          {/* Article Title */}
          <h1 className="text-[30px] sm:text-[40px] lg:text-[46px] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.12] mb-8 max-w-4xl">
            {article.title}
          </h1>

          {/* Meta Bar: Author, Published Date, Read Time */}
          <div className="pt-6 border-t border-[#E6ECF4] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              {article.author?.avatar && !avatarFailed ? (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  onError={() => setFailedAvatarSlug(slug)}
                  className="w-12 h-12 rounded-full object-cover border border-[#079BD0]/30 shadow-xs shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#E6F5FB] border border-[#079BD0]/30 flex items-center justify-center text-[#079BD0] text-sm font-bold shrink-0">
                  {article.author?.name?.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('')}
                </div>
              )}
              <div>
                <p className="text-sm font-bold text-[#1D2945] leading-none mb-1">
                  {article.author.name}
                </p>
                <p className="text-xs text-[#5B667E]">
                  {article.author.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#5B667E] font-medium">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#079BD0]" />
                {article.publishedDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#079BD0]" />
                {article.readTime}
              </span>
            </div>
          </div>
        </header>
      </EditorialHeroShell>

      {/* 2. Main Article Content Container */}
      <div className="container py-12 md:py-16">
        {/* Cover Image */}
        <Reveal direction="scale" delay={0.06} trigger="mount">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#F7F9FC] border border-[#E8ECF3] mb-12 shadow-md">
            <img
              src={article.coverImage}
              alt={article.title}
              onError={(e) => {
                if (article.fallbackImage && e.currentTarget.src !== article.fallbackImage) {
                  e.currentTarget.src = article.fallbackImage;
                }
              }}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#202B45]/80 via-[#202B45]/30 to-transparent p-4 sm:p-6 text-xs text-white/90 font-medium">
              Source: Xortican Techlogic Systems Engineering Library
            </div>
          </div>
        </Reveal>

        {/* Action Bar: Back to Blog + Social Share */}
        <Reveal direction="up" delay={0.1}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-[#E8ECF3]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0894CC] hover:text-[#202B45] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Articles</span>
          </Link>

          {/* Social Share Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#667085] mr-2 flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5 text-[#0894CC]" /> Share:
            </span>

            <button
              type="button"
              onClick={handleCopyLink}
              title="Copy Link"
              aria-label="Copy link to clipboard"
              className="p-2.5 bg-[#F7F9FC] hover:bg-[#E6F5FB] border border-[#E8ECF3] rounded-full text-[#202B45] hover:text-[#0894CC] transition-colors relative cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#0894CC]" /> : <Copy className="w-4 h-4" />}
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0894CC] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md">
                  Copied!
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={shareOnTwitter}
              title="Share on X / Twitter"
              aria-label="Share on X / Twitter"
              className="p-2.5 bg-[#F7F9FC] hover:bg-[#E6F5FB] border border-[#E8ECF3] rounded-full text-[#202B45] hover:text-[#0894CC] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={shareOnLinkedIn}
              title="Share on LinkedIn"
              aria-label="Share on LinkedIn"
              className="p-2.5 bg-[#F7F9FC] hover:bg-[#E6F5FB] border border-[#E8ECF3] rounded-full text-[#202B45] hover:text-[#0894CC] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z" />
              </svg>
            </button>
          </div>
        </div>
        </Reveal>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto space-y-10">
          {/* Executive Intro */}
          <Reveal direction="left">
            <p className="text-lg sm:text-xl md:text-2xl text-[#202B45] font-normal leading-relaxed border-l-4 border-[#0894CC] pl-6">
              {article.content.intro}
            </p>
          </Reveal>

          {/* Key Takeaways Box */}
          {article.content.keyTakeaways && (
            <Reveal direction="up" delay={0.08}>
              <div className="bg-[#F7F9FC] border border-[#E8ECF3] p-6 sm:p-8 rounded-2xl shadow-xs">
                <div className="flex items-center gap-2 mb-4 text-[#0894CC] text-xs font-bold uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>Executive Summary &amp; Key Takeaways</span>
                </div>
                <ul className="space-y-3">
                  {article.content.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#202B45] leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-[#0894CC] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {/* Detailed Content Sections */}
          {article.content.sections?.map((section, sIdx) => (
            <section key={sIdx} className="space-y-6 pt-4">
              {/* Main Section Heading */}
              <Reveal direction="up">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#202B45] tracking-tight leading-snug">
                  {section.heading}
                </h2>
              </Reveal>

              {/* Section Paragraphs */}
              {section.paragraphs?.map((p, pIdx) => (
                <Reveal key={pIdx} direction="up" delay={pIdx * 0.04}>
                  <p className="text-[#667085] text-base sm:text-lg leading-relaxed font-normal">
                    {p}
                  </p>
                </Reveal>
              ))}

              {/* Optional Callout Quote */}
              {section.quote && (
                <Reveal direction="left">
                  <div className="relative my-8 p-6 sm:p-8 bg-[#E6F5FB]/50 border-l-4 border-[#0894CC] rounded-r-2xl">
                    <Quote className="w-8 h-8 text-[#0894CC]/40 mb-3" />
                    <blockquote className="text-lg sm:text-xl italic text-[#202B45] mb-4 leading-relaxed">
                      "{section.quote.text}"
                    </blockquote>
                    <div className="text-xs uppercase tracking-wider text-[#0894CC] font-semibold">
                      — {section.quote.author}, <span className="text-[#667085]">{section.quote.role}</span>
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Subheadings and Lists */}
              {section.subheadings?.map((sub, subIdx) => (
                <Reveal key={subIdx} direction="up" delay={subIdx * 0.05}>
                  <div className="bg-[#F7F9FC] border border-[#E8ECF3] p-6 rounded-2xl space-y-4 my-6 xrt-card-hover">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0894CC]">
                      {sub.title}
                    </h3>
                    <p className="text-[#667085] text-sm sm:text-base leading-relaxed">
                      {sub.content}
                    </p>
                    {sub.bulletPoints && (
                      <ul className="space-y-2.5 pt-2">
                        {sub.bulletPoints.map((point, ptIdx) => (
                          <li key={ptIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#202B45] leading-relaxed">
                            <span className="text-[#0894CC] font-bold shrink-0">→</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </section>
          ))}

          {/* Author Bio Box */}
          <Reveal direction="scale">
            <div className="mt-14 bg-[#F7F9FC] border border-[#E8ECF3] p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6 xrt-card-hover">
              {article.author?.avatar && !avatarFailed ? (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  onError={() => setFailedAvatarSlug(slug)}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#0894CC]/40 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-[#E6F5FB] border-2 border-[#0894CC]/40 flex items-center justify-center text-[#0894CC] text-lg font-bold shrink-0">
                  {article.author?.name?.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('')}
                </div>
              )}
              <div className="text-center sm:text-left">
                <span className="text-[11px] font-semibold text-[#0894CC] uppercase tracking-wider block mb-1">
                  Written By
                </span>
                <h4 className="text-lg font-bold text-[#202B45] mb-1">
                  {article.author.name}
                </h4>
                <p className="text-xs text-[#667085] font-medium mb-3">
                  {article.author.role} at Xortican Techlogic
                </p>
                <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                  Specializing in next-generation cloud architectures, reactive systems, and digital product modernization for global enterprise operations.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Bottom Back Button & Share */}
          <Reveal direction="up">
            <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-white hover:bg-[#E6F5FB] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full hover:-translate-y-0.5 active:scale-[0.98] transition-all text-center"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Articles</span>
              </Link>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-sm cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 3. Related Articles Section */}
      <section className="py-16 md:py-24 bg-[#F7F9FC] border-t border-[#E8ECF3]">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#E8ECF3]">
            <div>
              <Reveal direction="down" distance={16} duration={0.5}>
                <p className="text-[#0894CC] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                  Keep Exploring
                </p>
              </Reveal>
              <Reveal direction="up" delay={0.08}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
                  Related <span className="text-[#0894CC]">Articles</span>
                </h2>
              </Reveal>
            </div>
            <Reveal direction="left" delay={0.14}>
              <Link
                to="/blog"
                className="text-xs font-semibold text-[#0894CC] hover:text-[#202B45] transition-colors uppercase tracking-wider flex items-center gap-1.5"
              >
                View Full Archive →
              </Link>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relArt, idx) => (
              <StaggerItem key={relArt.id} direction="up" className="h-full">
                <BlogCard article={relArt} index={idx} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Newsletter Section */}
      <NewsletterSection />
    </article>
  );
};

export default BlogDetail;
