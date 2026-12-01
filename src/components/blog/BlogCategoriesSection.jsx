import React from 'react';
import { Layers, Cpu, Globe, Bot, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, blogArticles } from '../../data/blogData';

const categoryMeta = {
  'All Articles': {
    icon: Layers,
    description: 'Complete archive across all engineering, design, and software domains.',
  },
  'Technology': {
    icon: Globe,
    description: 'Enterprise modernization, cloud systems, and strategic technology adoption.',
  },
  'Web Development': {
    icon: Code2,
    description: 'Modern frontend, React, Next.js, compiler reactivity, and responsive design.',
  },
  'Engineering': {
    icon: Cpu,
    description: 'Distributed backends, APIs, high-concurrency runtimes, and databases.',
  },
  'AI & Innovation': {
    icon: Bot,
    description: 'Autonomous multi-agent architectures, LLMs, and cognitive computing.',
  },
  'UI/UX Design': {
    icon: Palette,
    description: 'Design systems, accessibility compliance, micro-interactions, and UX.',
  },
};

const BlogCategoriesSection = ({ selectedCategory, onSelectCategory }) => {
  // Count articles strictly by primary category to match filter output
  const getCategoryCount = (category) => {
    if (category === 'All Articles') return blogArticles.length;
    return blogArticles.filter((a) => a.category === category).length;
  };

  return (
    <section className="py-14 md:py-20 bg-[#060606] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-3">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span>Section 03 // Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Explore by Technical Domain
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-2 max-w-xl">
              Filter our research library and architectural deep-dives by technical specialization.
            </p>
          </div>

          <div className="text-xs font-mono text-gray-500 hidden md:block">
            FILTER_ACTIVE: <span className="text-green-400 font-bold">{selectedCategory.toUpperCase()}</span>
          </div>
        </div>

        {/* Categories Grid (Interactive Category Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {BLOG_CATEGORIES.map((category) => {
            const meta = categoryMeta[category] || { icon: Layers, description: '' };
            const IconComponent = meta.icon;
            const count = getCategoryCount(category);
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`group relative overflow-hidden text-left p-6 sm:p-7 rounded-sm border transition-all duration-300 flex flex-col cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] border-green-500 ring-1 ring-green-500/40 shadow-[0_0_30px_rgba(34,197,94,0.25)] -translate-y-1'
                    : 'bg-[#0a0a0a] border-white/10 hover:border-white/30 hover:bg-[#0e0e0e]'
                }`}
              >
                {/* Top Row: Icon, Status Tag & Article Count */}
                <div className="flex items-center justify-between w-full mb-6">
                  <div
                    className={`w-12 h-12 rounded-sm flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.4)] scale-105'
                        : 'bg-white/5 text-green-400 group-hover:bg-green-500/10'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex items-center gap-2">
                    {isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-500 text-black text-[10px] font-mono font-bold uppercase rounded-sm shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
                        Active
                      </span>
                    ) : (
                      <span className="text-xs font-mono px-2.5 py-1 rounded-sm border bg-white/5 text-gray-400 border-white/10">
                        {count} {count === 1 ? 'Article' : 'Articles'}
                      </span>
                    )}

                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive
                          ? 'text-green-400 translate-x-0.5 -translate-y-0.5'
                          : 'text-gray-600 group-hover:text-gray-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </div>
                </div>

                {/* Bottom Row: Title and Description */}
                <div className="flex-1 flex flex-col">
                  <h3
                    className={`text-lg sm:text-xl font-bold uppercase tracking-tight mb-2 transition-colors ${
                      isActive ? 'text-green-400 font-black' : 'text-white group-hover:text-green-300'
                    }`}
                  >
                    {category}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {meta.description}
                  </p>
                </div>

                {/* Active Indicator Line */}
                <div
                  className={`absolute bottom-0 left-0 transition-all duration-500 ${
                    isActive ? 'h-1 w-full bg-green-500 shadow-[0_0_8px_#22c55e]' : 'h-0.5 w-0 bg-white/20 group-hover:w-1/3'
                  }`}
                />
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default BlogCategoriesSection;
