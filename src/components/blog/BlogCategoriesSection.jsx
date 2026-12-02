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
  const getCategoryCount = (category) => {
    if (category === 'All Articles') return blogArticles.length;
    return blogArticles.filter((a) => a.category === category).length;
  };

  return (
    <section className="py-16 md:py-24 bg-[#050505] border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        {/* Section Header (matching Home DynamicServiceHero) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
              Disciplines
            </p>
            <h2 className="font-black text-white uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Technical <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Domains</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-3 max-w-xl leading-relaxed">
              Filter our research library and architectural deep-dives by technical specialization.
            </p>
          </div>

          <div className="text-xs font-bold uppercase tracking-widest text-gray-500 hidden md:block shrink-0 whitespace-nowrap">
            Active Filter: <span className="text-green-400">{selectedCategory}</span>
          </div>
        </div>

        {/* Categories Grid (Home container hover style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_CATEGORIES.map((category, index) => {
            const meta = categoryMeta[category] || { icon: Layers, description: '' };
            const IconComponent = meta.icon;
            const count = getCategoryCount(category);
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`group relative text-left p-6 sm:p-8 rounded-sm border overflow-hidden transition-all duration-500 flex flex-col cursor-pointer bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C] ${
                  isActive
                    ? 'border-green-500/70 -translate-y-2 shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)]'
                    : 'border-white/10 hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)]'
                }`}
              >
                {/* Top Row: Icon & Article Count */}
                <div className="flex items-center justify-between w-full mb-6 relative z-10">
                  <div
                    className={`w-12 h-12 rounded-sm border flex items-center justify-center transition-colors duration-300 ${
                      isActive
                        ? 'border-green-500/60 text-green-400'
                        : 'border-white/10 text-green-400 group-hover:border-green-500/50'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${
                        isActive
                          ? 'bg-green-500 text-black border-green-400'
                          : 'border-green-500/30 bg-black/50 text-green-400'
                      }`}
                    >
                      {isActive ? 'Active' : `${count} ${count === 1 ? 'Article' : 'Articles'}`}
                    </span>

                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive
                          ? 'text-green-400 translate-x-0.5 -translate-y-0.5'
                          : 'text-gray-500 group-hover:text-green-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </div>
                </div>

                {/* Bottom Row: Title and Description */}
                <div className="flex-1 flex flex-col relative z-10">
                  <h3
                    className={`text-2xl font-black mb-3 transition-colors duration-300 ${
                      isActive ? 'text-green-400' : 'text-white group-hover:text-green-400'
                    }`}
                  >
                    {category}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed pr-8">
                    {meta.description}
                  </p>
                </div>

                {/* Decorative Number (matching Home DynamicServiceHero) */}
                <div
                  className={`absolute bottom-3 right-4 text-6xl font-black pointer-events-none transition-colors duration-500 ${
                    isActive ? 'text-green-500/15' : 'text-white/5 group-hover:text-green-500/10'
                  }`}
                >
                  0{index + 1}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogCategoriesSection;
