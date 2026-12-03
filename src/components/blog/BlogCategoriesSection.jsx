import { Layers, Cpu, Globe, Bot, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, blogArticles } from '../../data/blogData';

const categoryMeta = {
  'All Articles': {
    icon: Layers,
    description: 'Complete archive across all engineering, design, and software domains.',
  },
  Technology: {
    icon: Globe,
    description: 'Enterprise modernization, cloud systems, and strategic technology adoption.',
  },
  'Web Development': {
    icon: Code2,
    description: 'Modern frontend, React, Next.js, compiler reactivity, and responsive design.',
  },
  Engineering: {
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
    <section className="py-16 md:py-24 bg-white border-b border-[#E8ECF3] relative overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              Disciplines
            </span>
            <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Technical <span className="text-[#5279D9]">Domains</span>
            </h2>
            <p className="text-[#667085] text-sm md:text-base mt-3 max-w-xl leading-relaxed">
              Filter our research library and architectural deep-dives by technical specialization.
            </p>
          </div>

          <div className="text-xs font-semibold uppercase tracking-wider text-[#667085] hidden md:block shrink-0">
            Active Filter: <span className="text-[#5279D9] font-bold">{selectedCategory}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                className={`group text-left p-7 rounded-2xl border transition-all duration-300 flex flex-col cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#5279D9] shadow-[0_14px_34px_rgba(82,121,217,0.12)]'
                    : 'bg-[#F7F9FC] border-[#E8ECF3] hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.08)]'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#5279D9] text-white'
                        : 'bg-[#EAF0FF] text-[#5279D9] group-hover:bg-[#5279D9] group-hover:text-white'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        isActive
                          ? 'bg-[#5279D9] text-white'
                          : 'bg-white border border-[#E8ECF3] text-[#5279D9]'
                      }`}
                    >
                      {isActive ? 'Active' : `${count} ${count === 1 ? 'Article' : 'Articles'}`}
                    </span>

                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? 'text-[#5279D9]' : 'text-[#667085] group-hover:text-[#5279D9]'
                      }`}
                    />
                  </div>
                </div>

                <h3
                  className={`text-xl font-bold mb-2.5 transition-colors ${
                    isActive ? 'text-[#5279D9]' : 'text-[#202B45] group-hover:text-[#5279D9]'
                  }`}
                >
                  {category}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  {meta.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogCategoriesSection;
