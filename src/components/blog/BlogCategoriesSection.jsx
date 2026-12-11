import { Layers, Cpu, Globe, Bot, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, blogArticles } from '../../data/blogData';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
    <section className="py-16 md:py-24 bg-[#120D24] border-b border-white/10 relative overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal direction="left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              Disciplines
            </span>
            <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Technical <span className="heading-highlight text-[#22D3EE]">Domains</span>
            </h2>
            <p className="text-[#9CA3AF] text-sm md:text-base mt-3 max-w-xl leading-relaxed">
              Filter our research library and architectural deep-dives by technical specialization.
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] hidden md:block shrink-0">
            Active Filter: <span className="text-[#A855F7] font-bold">{selectedCategory}</span>
          </Reveal>
        </div>

        <StaggerGroup staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_CATEGORIES.map((category) => {
            const meta = categoryMeta[category] || { icon: Layers, description: '' };
            const IconComponent = meta.icon;
            const count = getCategoryCount(category);
            const isActive = selectedCategory === category;

            return (
              <StaggerItem key={category} direction="scale" className="h-full">
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`group w-full h-full text-left p-7 rounded-2xl border transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1 ${
                    isActive
                      ? 'bg-[#120D24] border-[#A855F7] shadow-[0_14px_34px_rgba(168,85,247,0.12)]'
                      : 'bg-[#0B0816] border-white/10 hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.08)]'
                  }`}
                >
                <div className="flex items-center justify-between w-full mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#A855F7] text-white'
                        : 'bg-[#2D1B4E] text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        isActive
                          ? 'bg-[#A855F7] text-white'
                          : 'bg-[#120D24] border border-white/10 text-[#A855F7]'
                      }`}
                    >
                      {isActive ? 'Active' : `${count} ${count === 1 ? 'Article' : 'Articles'}`}
                    </span>

                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? 'text-[#A855F7]' : 'text-[#9CA3AF] group-hover:text-[#A855F7]'
                      }`}
                    />
                  </div>
                </div>

                <h3
                  className={`text-xl font-bold mb-2.5 transition-colors ${
                    isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                  }`}
                >
                  {category}
                </h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {meta.description}
                </p>
              </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default BlogCategoriesSection;
