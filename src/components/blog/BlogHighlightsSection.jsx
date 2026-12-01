import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Cpu, Terminal, ArrowRight, Activity, Database, Check } from 'lucide-react';

const highlights = [
  {
    tag: 'XRT_CORE_01',
    category: 'AI & Engineering',
    title: 'Autonomous Multi-Agent Networks',
    description: 'Moving beyond autocomplete into collaborative agent swarms that draft schemas, test edge cases, and auto-remediate production bottlenecks.',
    stat: '60% Faster Delivery',
    link: '/blog/artificial-intelligence-and-the-future-of-engineering',
    icon: Cpu,
  },
  {
    tag: 'XRT_CORE_02',
    category: 'Web Architecture',
    title: 'Sub-100ms Edge Hydration',
    description: 'Eliminating bulky virtual DOM overhead with ahead-of-time compiled fine-grained reactivity and zero-bundle-size server components.',
    stat: '<100ms FCP Metric',
    link: '/blog/the-future-of-web-development-in-2026',
    icon: Zap,
  },
  {
    tag: 'XRT_CORE_03',
    category: 'Backend Systems',
    title: 'Distributed Event-Driven Fabrics',
    description: 'Decoupling services through Apache Kafka and Redis cluster meshes, guaranteeing fault-tolerant scalability under peak global traffic.',
    stat: 'Zero-Lock Concurrency',
    link: '/blog/understanding-modern-backend-technologies',
    icon: Database,
  },
  {
    tag: 'XRT_CORE_04',
    category: 'Digital Strategy',
    title: 'Composable Enterprise Infrastructure',
    description: 'Replacing rigid monoliths with API-first micro-capabilities via the Strangler Fig pattern, eliminating costly technical debt.',
    stat: '40% Lower OpEx',
    link: '/blog/why-businesses-need-modern-digital-solutions',
    icon: ShieldCheck,
  },
];

const BlogHighlightsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#050505] border-b border-white/5 relative overflow-hidden">
      {/* Background Decorative Tech Elements */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-green-500 font-mono text-xs uppercase tracking-[0.3em] mb-3">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span>Section 05 // Technical Benchmarks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
              Engineering Highlights &amp; Research Focus
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-2">
              A synthesis of systemic architectural paradigms, performance metrics, and technological principles driving our digital products.
            </p>
          </div>

          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 bg-white/5 rounded-full text-xs font-mono text-gray-300">
              <Activity className="w-3.5 h-3.5 text-green-400" />
              <span>LIVE BENCHMARKS</span>
            </span>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {highlights.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden bg-[#0b0b0b] border border-white/10 hover:border-green-500/50 p-7 rounded-sm flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex-1 flex flex-col">
                  {/* Top Meta */}
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-gray-500 mb-6">
                    <span className="text-green-500 font-bold tracking-widest shrink-0">{item.tag}</span>
                    <span className="text-[11px] text-gray-400 uppercase tracking-wider text-right truncate">{item.category}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-green-400 mb-5 group-hover:bg-green-500 group-hover:text-black transition-colors duration-300 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight leading-snug mb-3 lg:min-h-[3.25rem] group-hover:text-green-400 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row */}
                <div className="mt-auto pt-5 border-t border-white/5">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest shrink-0">Target Metric</span>
                    <span className="text-xs font-mono font-bold text-green-400 text-right">{item.stat}</span>
                  </div>

                  <Link
                    to={item.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-white uppercase tracking-wider group-hover:text-green-400 transition-colors"
                  >
                    <span>Read Full Memo</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-green-500 group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            );
          })}
        </div>

        {/* Enterprise Reliability Telemetry Bar */}
        <div className="mt-12 p-6 bg-[#0a0a0a] border border-white/5 rounded-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Target Uptime</p>
            <p className="text-lg sm:text-xl font-bold font-mono text-white">99.99% Reliability</p>
          </div>
          <div>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Architecture</p>
            <p className="text-lg sm:text-xl font-bold font-mono text-green-400">Zero-Trust Mesh</p>
          </div>
          <div>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Delivery Standard</p>
            <p className="text-lg sm:text-xl font-bold font-mono text-white">Automated CI/CD</p>
          </div>
          <div>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Accessibility</p>
            <p className="text-lg sm:text-xl font-bold font-mono text-green-400">WCAG AAA Certified</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BlogHighlightsSection;
