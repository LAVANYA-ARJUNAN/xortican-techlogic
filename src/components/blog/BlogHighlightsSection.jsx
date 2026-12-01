import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Zap,
  Cpu,
  ArrowRight,
  Activity,
  Database,
  X,
  CheckCircle2,
  Terminal,
  BookOpen,
} from 'lucide-react';

const highlights = [
  {
    tag: 'XRT_CORE_01',
    category: 'AI & Engineering',
    title: 'Autonomous Multi-Agent Networks',
    description:
      'Moving beyond autocomplete into collaborative agent swarms that draft schemas, test edge cases, and auto-remediate production bottlenecks.',
    stat: '60% Faster Delivery',
    link: '/blog/artificial-intelligence-and-the-future-of-engineering',
    relatedArticleTitle: 'Artificial Intelligence and the Future of Engineering',
    icon: Cpu,
    memo: {
      subtitle: 'Technical Architecture Memo // Multi-Agent SDLC Orchestration',
      published: 'November 2026 • Revision 2.4',
      metrics: [
        { label: 'Delivery Velocity', value: '+60%' },
        { label: 'Automated Test Coverage', value: '99.4%' },
        { label: 'Security Triage Time', value: '< 4 mins' },
      ],
      summary:
        'Single-prompt developer assistants plateau when confronted with cross-service architectures. Xortican Techlogic deploys specialized multi-agent swarms where domain-isolated AI agents collaborate across architecture planning, implementation, automated synthetic QA, and production anomaly remediation.',
      architecturePoints: [
        'Planner & Schema Agents validate API contracts, database migrations, and TypeScript interfaces prior to implementation.',
        'Verification Agents continuously generate edge-case regression suites and fuzz-test distributed endpoints in isolated sandboxes.',
        'Telemetry Watchers correlate runtime anomalies with recent commits and draft deterministic remediation patches for human review.',
      ],
      stack: ['LangGraph', 'FastAPI', 'OpenTelemetry', 'Docker Sandboxes'],
    },
  },
  {
    tag: 'XRT_CORE_02',
    category: 'Web Architecture',
    title: 'Sub-100ms Edge Hydration',
    description:
      'Eliminating bulky virtual DOM overhead with ahead-of-time compiled fine-grained reactivity and zero-bundle-size server components.',
    stat: '<100ms FCP Metric',
    link: '/blog/the-future-of-web-development-in-2026',
    relatedArticleTitle: 'The Future of Web Development in 2026',
    icon: Zap,
    memo: {
      subtitle: 'Technical Architecture Memo // Compiler-Driven Web Performance',
      published: 'November 2026 • Revision 3.1',
      metrics: [
        { label: 'First Contentful Paint', value: '< 100ms' },
        { label: 'JS Payload Reduction', value: '-72%' },
        { label: 'Core Web Vitals Score', value: '99 / 100' },
      ],
      summary:
        'Traditional hydration forces browsers to download, parse, and execute massive client JavaScript trees before an interface becomes interactive. By combining edge-streamed server components with fine-grained reactive islands and WebAssembly modules, we deliver desktop-class responsiveness on any network.',
      architecturePoints: [
        'Zero-runtime Server Components execute heavy data queries on globally distributed edge nodes near the end user.',
        'Selective Island Hydration loads interactive JavaScript strictly for active UI controls visible in the viewport.',
        'Ahead-of-Time (AOT) compilation eliminates unnecessary virtual DOM tree diffing on low-power mobile devices.',
      ],
      stack: ['React 19', 'Vite / Next.js', 'WebAssembly', 'Tailwind v4'],
    },
  },
  {
    tag: 'XRT_CORE_03',
    category: 'Backend Systems',
    title: 'Distributed Event-Driven Fabrics',
    description:
      'Decoupling services through Apache Kafka and Redis cluster meshes, guaranteeing fault-tolerant scalability under peak global traffic.',
    stat: 'Zero-Lock Concurrency',
    link: '/blog/understanding-modern-backend-technologies',
    relatedArticleTitle: 'Understanding Modern Backend Technologies',
    icon: Database,
    memo: {
      subtitle: 'Technical Architecture Memo // High-Throughput Backend Core',
      published: 'November 2026 • Revision 2.8',
      metrics: [
        { label: 'Throughput Capacity', value: '120K req/s' },
        { label: 'P99 API Latency', value: '< 12ms' },
        { label: 'System Availability', value: '99.99%' },
      ],
      summary:
        'Synchronous microservice chains fail catastrophically when a single downstream dependency degrades. Our distributed event-driven fabric decouples producers from consumers using durable event logs, polyglot persistence, and zero-trust mutual TLS communication.',
      architecturePoints: [
        'Asynchronous event brokers isolate traffic bursts so downstream workers process workloads safely at optimal capacity.',
        'Polyglot persistence pairs PostgreSQL transactional integrity with Redis sub-millisecond caching and vector search.',
        'End-to-end OpenTelemetry distributed tracing pinpoints cross-service latency bottlenecks in real time.',
      ],
      stack: ['Node.js / Go', 'Apache Kafka', 'PostgreSQL & Redis', 'mTLS Mesh'],
    },
  },
  {
    tag: 'XRT_CORE_04',
    category: 'Digital Strategy',
    title: 'Composable Enterprise Infrastructure',
    description:
      'Replacing rigid monoliths with API-first micro-capabilities via the Strangler Fig pattern, eliminating costly technical debt.',
    stat: '40% Lower OpEx',
    link: '/blog/why-businesses-need-modern-digital-solutions',
    relatedArticleTitle: 'Why Businesses Need Modern Digital Solutions',
    icon: ShieldCheck,
    memo: {
      subtitle: 'Technical Architecture Memo // Zero-Downtime Modernization',
      published: 'November 2026 • Revision 1.9',
      metrics: [
        { label: 'Infrastructure OpEx', value: '-40%' },
        { label: 'Release Frequency', value: '10x Faster' },
        { label: 'Migration Downtime', value: '0 mins' },
      ],
      summary:
        'Legacy monolithic platforms lock enterprise budgets into server maintenance rather than product innovation. Using the Strangler Fig pattern, we incrementally replace brittle modules with composable, API-first cloud services without interrupting live business operations.',
      architecturePoints: [
        'Incremental edge routing intercepts legacy endpoints and seamlessly migrates traffic domain-by-domain to modern services.',
        'Automated CI/CD canary rollouts validate every production release with instant telemetry-triggered rollbacks.',
        'Unified headless API gateways consolidate web, mobile, and partner integrations under one zero-trust perimeter.',
      ],
      stack: ['Kubernetes', 'GraphQL Federation', 'Terraform', 'AWS / GCP'],
    },
  },
];

const BlogHighlightsSection = () => {
  const [activeMemo, setActiveMemo] = useState(null);

  // Close modal on Escape key & prevent background scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveMemo(null);
    };

    if (activeMemo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMemo]);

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
                onClick={() => setActiveMemo(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveMemo(item);
                  }
                }}
                aria-label={`Read full memo: ${item.title}`}
                className="group relative overflow-hidden bg-[#0b0b0b] border border-white/10 hover:border-green-500/50 p-7 rounded-sm flex flex-col transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus:border-green-500"
              >
                <div className="flex-1 flex flex-col">
                  {/* Top Meta */}
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-gray-500 mb-6">
                    <span className="text-green-500 font-bold tracking-widest shrink-0">{item.tag}</span>
                    <span className="text-[11px] text-gray-400 uppercase tracking-wider text-right truncate">
                      {item.category}
                    </span>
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
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest shrink-0">
                      Target Metric
                    </span>
                    <span className="text-xs font-mono font-bold text-green-400 text-right">{item.stat}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMemo(item);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-200 hover:text-white uppercase tracking-wider group-hover:text-green-400 transition-colors cursor-pointer"
                  >
                    <span>Read Full Memo</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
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

      {/* Full Technical Memo Reader Modal */}
      {activeMemo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveMemo(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="memo-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0c0c0c] border border-green-500/40 rounded-sm shadow-[0_0_50px_rgba(34,197,94,0.2)] text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-[#0c0c0c]/95 backdrop-blur-md border-b border-white/10 px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 bg-green-500/15 border border-green-500/40 text-green-400 font-mono text-xs font-bold tracking-widest rounded-sm shrink-0">
                  {activeMemo.tag}
                </span>
                <span className="text-xs font-mono text-gray-400 uppercase truncate">
                  {activeMemo.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveMemo(null)}
                aria-label="Close technical memo"
                className="p-2 rounded-sm bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Memo Header Info */}
              <div>
                <p className="text-[11px] font-mono text-green-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>{activeMemo.memo.subtitle}</span>
                </p>
                <h3
                  id="memo-modal-title"
                  className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-snug mb-2"
                >
                  {activeMemo.title}
                </h3>
                <p className="text-xs font-mono text-gray-500">{activeMemo.memo.published}</p>
              </div>

              {/* Telemetry Benchmarks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeMemo.memo.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="bg-[#121212] border border-white/10 p-4 rounded-sm"
                  >
                    <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">
                      {metric.label}
                    </p>
                    <p className="text-xl font-black font-mono text-green-400">{metric.value}</p>
                  </div>
                ))}
              </div>

              {/* Executive Abstract */}
              <div className="border-l-2 border-green-500 pl-5">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                  Executive Brief
                </h4>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  {activeMemo.memo.summary}
                </p>
              </div>

              {/* Architectural Implementation Points */}
              <div className="bg-[#090909] border border-white/5 p-5 sm:p-6 rounded-sm space-y-4">
                <h4 className="text-xs font-mono text-green-400 uppercase tracking-widest flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Core Architectural Specifications</span>
                </h4>
                <ul className="space-y-3">
                  {activeMemo.memo.architecturePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Stack */}
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">
                  Reference Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeMemo.memo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-mono rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="border-t border-white/10 bg-[#090909] px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveMemo(null)}
                className="px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Close Memo
              </button>

              <Link
                to={activeMemo.link}
                onClick={() => setActiveMemo(null)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-black text-xs font-bold uppercase tracking-wider rounded-sm transition-all active:scale-95 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
              >
                <span>Read Deep-Dive Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogHighlightsSection;
