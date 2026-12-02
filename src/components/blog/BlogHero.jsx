import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Hero from '../../assets/strategy/main-hero.jpg';

const BlogHero = ({ onExploreArticles, featuredSlug }) => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={Hero}
          alt="Blog Engineering Background"
          className="w-full h-full object-cover object-center"
        />
        {/* 2. Dark Overlay - Exact match with HomeHero & CareerHero */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      </div>

      {/* 3. Content Container - Exact alignment & spacing of HomeHero & CareerHero */}
      <div className="relative z-20 sm:mt-0 max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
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

        {/* Innovation Badge - Exact match with HomeHero & CareerHero */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Engineering Insights &amp; Tech
        </div>

        {/* Main Heading - Exact font size, color, gradient, and leading of HomeHero & CareerHero */}
        <h1 className="lg:text-6xl font-black text-white uppercase lg:leading-[1.1]">
          Insights, Ideas &amp; <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">
            Innovation
          </span>
        </h1>

        {/* Subtext - Exact h6 style of HomeHero & CareerHero */}
        <h6 className="mt-8 text-gray-300 max-w-2xl leading-relaxed">
          Discover insights, ideas and the latest innovations in engineering, technology and digital solutions.
        </h6>

        {/* Action Buttons - Exact match with HomeHero & CareerHero */}
        <div className="mt-12 flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onExploreArticles}
            className="px-8 py-4 cursor-pointer bg-green-500 text-black font-bold rounded-sm hover:bg-green-400 transition-all hover:scale-105"
          >
            Explore Articles
          </button>

          <button
            type="button"
            onClick={() => navigate(featuredSlug ? `/blog/${featuredSlug}` : '/contact')}
            className="group relative px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-sm hover:border-white transition-all overflow-hidden cursor-pointer"
          >
            <span className="relative z-10">Featured Article</span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            <span className="absolute inset-0 z-10 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Featured Article
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
