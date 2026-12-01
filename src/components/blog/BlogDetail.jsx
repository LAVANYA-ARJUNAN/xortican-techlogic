import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogArticles } from '../../data/blogData';
import BlogCard from './BlogCard';
import NewsletterSection from './NewsletterSection';
import {
  Calendar,
  Clock,
  ChevronRight,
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
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  // Find the current article by slug
  const article = blogArticles.find((art) => art.slug === slug);

  // If article not found
  if (!article) {
    return (
      <div className="bg-[#0a0a0a] min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs uppercase tracking-widest rounded-full mb-6">
          <span>Error 404 // Article Missing</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
          Article Not Found
        </h1>
        <p className="text-gray-400 max-w-md mb-8 text-sm sm:text-base">
          The requested engineering article could not be located. It may have been archived or moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]"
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
    <article className="bg-[#0a0a0a] min-h-screen text-white selection:bg-green-500 selection:text-black">
      
      {/* 1. Header Banner & Breadcrumbs */}
      <header className="relative pt-12 pb-12 md:pt-16 md:pb-16 bg-[#070707] border-b border-white/5 overflow-hidden">
        {/* Tech Grid Background Accent */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-500">
              <li>
                <Link to="/" className="text-gray-400 hover:text-green-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-green-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </li>
              <li className="text-green-400 font-medium truncate max-w-xs sm:max-w-md" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Category Badge & Status */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Link
              to={`/blog?category=${encodeURIComponent(article.category)}`}
              className="px-3 py-1 bg-green-500/10 border border-green-500/40 text-green-400 font-mono text-xs uppercase tracking-wider rounded-sm font-semibold hover:bg-green-500 hover:text-black transition-colors"
            >
              {article.category}
            </Link>
            {article.featured && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500 text-black text-xs font-bold uppercase tracking-wider rounded-sm">
                <Sparkles className="w-3 h-3" />
                Featured Article
              </span>
            )}
            <span className="text-xs font-mono text-gray-500 ml-auto hidden sm:inline-block">
              TECHNICAL MEMO // XRT-LOG
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-8">
            {article.title}
          </h1>

          {/* Meta Bar: Author, Published Date, Read Time */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            
            <div className="flex items-center gap-3.5">
              {article.author?.avatar && !avatarFailed ? (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  onError={() => setAvatarFailed(true)}
                  className="w-12 h-12 rounded-full object-cover border border-green-500/40 shadow-sm shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center text-green-400 font-mono text-sm font-bold shrink-0">
                  {article.author?.name?.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('')}
                </div>
              )}
              <div>
                <p className="text-sm font-bold text-white leading-none mb-1">
                  {article.author.name}
                </p>
                <p className="text-xs text-gray-400 font-mono">
                  {article.author.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-green-500" />
                {article.publishedDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-green-500" />
                {article.readTime}
              </span>
            </div>

          </div>

        </div>
      </header>

      {/* 2. Main Article Content Container */}
      <main className="max-w-5xl mx-auto px-6 md:px-8 py-12 md:py-16">
        
        {/* Cover Image */}
        <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden bg-[#111111] border border-white/10 mb-12 shadow-2xl">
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
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 sm:p-6 text-xs font-mono text-gray-300">
            Source: Xortican Techlogic Systems Engineering Library
          </div>
        </div>

        {/* Action Bar: Back to Blog + Social Share */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-white/10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-green-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Articles</span>
          </Link>

          {/* Social Share Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-gray-500 mr-2 flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5 text-green-500" /> Share:
            </span>

            <button
              type="button"
              onClick={handleCopyLink}
              title="Copy Link"
              aria-label="Copy link to clipboard"
              className="p-2 bg-[#121212] hover:bg-white/10 border border-white/10 rounded-sm text-gray-300 hover:text-white transition-colors relative"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-500 text-black text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm whitespace-nowrap shadow-md">
                  Copied!
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={shareOnTwitter}
              title="Share on X / Twitter"
              aria-label="Share on X / Twitter"
              className="p-2 bg-[#121212] hover:bg-white/10 border border-white/10 rounded-sm text-gray-300 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </button>

            <button
              type="button"
              onClick={shareOnLinkedIn}
              title="Share on LinkedIn"
              aria-label="Share on LinkedIn"
              className="p-2 bg-[#121212] hover:bg-white/10 border border-white/10 rounded-sm text-gray-300 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto space-y-10">
          
          {/* Executive Intro */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 font-light leading-relaxed border-l-2 border-green-500 pl-6">
            {article.content.intro}
          </p>

          {/* Key Takeaways Box */}
          {article.content.keyTakeaways && (
            <div className="bg-[#0e0e0e] border border-green-500/30 p-6 sm:p-8 rounded-sm shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-green-400 font-mono text-xs font-bold uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                <span>Executive Summary &amp; Key Takeaways</span>
              </div>
              <ul className="space-y-3">
                {article.content.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Detailed Content Sections */}
          {article.content.sections?.map((section, sIdx) => (
            <section key={sIdx} className="space-y-6 pt-4">
              
              {/* Main Section Heading */}
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-snug">
                {section.heading}
              </h2>

              {/* Section Paragraphs */}
              {section.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-gray-300 text-base sm:text-lg leading-relaxed font-normal">
                  {p}
                </p>
              ))}

              {/* Optional Callout Quote */}
              {section.quote && (
                <div className="relative my-8 p-6 sm:p-8 bg-white/[0.02] border-l-4 border-green-500 rounded-r-sm">
                  <Quote className="w-8 h-8 text-green-500/40 mb-3" />
                  <blockquote className="text-lg sm:text-xl italic font-serif text-gray-100 mb-4 leading-relaxed">
                    "{section.quote.text}"
                  </blockquote>
                  <div className="text-xs font-mono uppercase tracking-wider text-green-400 font-semibold">
                    — {section.quote.author}, <span className="text-gray-400">{section.quote.role}</span>
                  </div>
                </div>
              )}

              {/* Subheadings and Lists */}
              {section.subheadings?.map((sub, subIdx) => (
                <div key={subIdx} className="bg-[#0c0c0c] border border-white/5 p-6 rounded-sm space-y-4 my-6">
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-green-400">
                    {sub.title}
                  </h3>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {sub.content}
                  </p>
                  {sub.bulletPoints && (
                    <ul className="space-y-2.5 pt-2">
                      {sub.bulletPoints.map((point, ptIdx) => (
                        <li key={ptIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 leading-relaxed font-mono">
                          <span className="text-green-500 font-bold shrink-0">→</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

            </section>
          ))}

          {/* Author Bio Box */}
          <div className="mt-14 bg-[#0d0d0d] border border-white/10 p-6 sm:p-8 rounded-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {article.author?.avatar && !avatarFailed ? (
              <img
                src={article.author.avatar}
                alt={article.author.name}
                onError={() => setAvatarFailed(true)}
                className="w-16 h-16 rounded-full object-cover border-2 border-green-500/50 shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-green-500/15 border-2 border-green-500/50 flex items-center justify-center text-green-400 font-mono text-lg font-bold shrink-0">
                {article.author?.name?.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('')}
              </div>
            )}
            <div className="text-center sm:text-left">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest block mb-1">
                Written By
              </span>
              <h4 className="text-lg font-bold text-white mb-1">
                {article.author.name}
              </h4>
              <p className="text-xs font-mono text-gray-400 mb-3">
                {article.author.role} at Xortican Techlogic
              </p>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Specializing in next-generation cloud architectures, reactive systems, and digital product modernization for global enterprise operations.
              </p>
            </div>
          </div>

          {/* Bottom Back Button & Share */}
          <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-[#111111] hover:bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-all text-center"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)] cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
            </button>
          </div>

        </div>

      </main>

      {/* 3. Related Articles Section */}
      <section className="py-16 md:py-20 bg-[#070707] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/5">
            <div>
              <p className="text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-1">
                Keep Exploring
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                Related Articles
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-xs font-mono text-gray-400 hover:text-green-400 transition-colors uppercase tracking-wider flex items-center gap-1"
            >
              View Full Archive →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relArt) => (
              <BlogCard key={relArt.id} article={relArt} />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Newsletter Section */}
      <NewsletterSection />

    </article>
  );
};

export default BlogDetail;
