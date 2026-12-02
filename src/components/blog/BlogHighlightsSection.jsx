import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Zap,
  Cpu,
  Activity,
  Database,
  X,
  CheckCircle2,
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
    stat: 'Zero-Lock Async',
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

const telemetryStats = [
  { label: 'Target Uptime', value: '99.99%' },
  { label: 'Architecture', value: 'Zero-Trust' },
  { label: 'Delivery', value: 'CI/CD' },
  { label: 'Accessibility', value: 'WCAG AAA' },
];

const BlogHighlightsSection = () => {
  const [activeMemo, setActiveMemo] = useState(null);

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
      {/* Ambient Background Glow (matching Home ImpactSection) */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-green-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        {/* Section Header (matching Home DynamicServiceHero) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
              Technical Benchmarks
            </p>
            <h2 className="font-black text-white uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Engineering <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Highlights</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-3 leading-relaxed">
              A synthesis of systemic architectural paradigms, performance metrics, and technological principles driving our digital products.
            </p>
          </div>

          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 border border-green-500/30 bg-green-500/10 rounded-full text-xs font-bold uppercase tracking-widest text-green-400">
              <Activity className="w-3.5 h-3.5" />
              <span>Live Benchmarks</span>
            </span>
          </div>
        </div>

        {/* Highlights Grid (matching Home container hover style) */}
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
                className="group relative overflow-hidden bg-gradient-to-t from-[#0a0a0a] to-[#0C0C0C] border border-white/10 hover:border-green-500/50 hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)] p-6 rounded-sm flex flex-col transition-all duration-500 cursor-pointer focus:outline-none focus:border-green-500"
              >
                <div className="flex-1 flex flex-col relative z-10">
                  {/* Top Meta */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest mb-6">
                    <span className="text-green-400 shrink-0">{item.tag}</span>
                    <span className="text-gray-500 text-right truncate">{item.category}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-11 h-11 rounded-sm border border-white/10 flex items-center justify-center text-green-400 mb-5 group-hover:border-green-500/50 transition-colors duration-300 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-black text-white leading-snug mb-3 md:min-h-[3.5rem] lg:min-h-[5rem] xl:min-h-[3.5rem] group-hover:text-green-400 transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row */}
                <div className="mt-auto pt-5 border-t border-white/10 relative z-10">
                  <div className="flex flex-row lg:flex-col xl:flex-row items-center lg:items-start xl:items-center justify-between gap-2 lg:gap-1 xl:gap-2 mb-4">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest shrink-0">
                      Target Metric
                    </span>
                    <span className="text-xs font-bold text-green-400 whitespace-nowrap">
                      {item.stat}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMemo(item);
                    }}
                    className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider group-hover:text-green-400 transition-colors cursor-pointer"
                  >
                    <span>Read Full Memo</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>

                {/* Decorative Number (matching Home DynamicServiceHero) */}
                <div className="absolute bottom-2 right-3 text-6xl font-black text-white/5 pointer-events-none group-hover:text-green-500/10 transition-colors duration-500">
                  0{index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Telemetry Stats Bar (matching Home ImpactSection stats style) */}
        <div className="mt-12 p-5 sm:p-8 bg-[#0a0a0a]/40 backdrop-blur-2xl border border-white/5 rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {telemetryStats.map((stat) => (
            <div key={stat.label} className="flex flex-col justify-between group">
              <p className="text-white text-xl sm:text-3xl lg:text-2xl xl:text-3xl font-black mb-2 tabular-nums tracking-tighter whitespace-nowrap group-hover:text-green-500 transition-all duration-500">
                {stat.value}
              </p>
              <div className="flex items-center gap-2 sm:gap-2.5 mt-auto">
                <div className="w-1 h-1 bg-green-500 rounded-full group-hover:w-3 sm:group-hover:w-4 transition-all duration-500 shrink-0" />
                <span className="text-gray-500 text-[9px] sm:text-[10px] font-black uppercase tracking-wider sm:tracking-widest whitespace-nowrap group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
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
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0C0C0C] border border-green-500/40 rounded-sm shadow-[0_20px_50px_-10px_rgba(34,197,94,0.3)] text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-[#0C0C0C]/95 backdrop-blur-md border-b border-white/10 px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 bg-green-500/15 border border-green-500/40 text-green-400 text-xs font-bold tracking-widest rounded-full shrink-0">
                  {activeMemo.tag}
                </span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest truncate">
                  {activeMemo.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveMemo(null)}
                aria-label="Close technical memo"
                className="p-2 rounded-sm border border-white/10 text-gray-400 hover:border-green-500/50 hover:text-green-400 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <p className="text-xs font-bold text-green-400 uppercase tracking-widest mb-2">
                  {activeMemo.memo.subtitle}
                </p>
                <h3
                  id="memo-modal-title"
                  className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-snug mb-2"
                >
                  {activeMemo.title}
                </h3>
                <p className="text-xs text-gray-500 font-medium">{activeMemo.memo.published}</p>
              </div>

              {/* Telemetry Benchmarks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeMemo.memo.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="bg-[#0a0a0a] border border-white/10 p-4 rounded-sm"
                  >
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                      {metric.label}
                    </p>
                    <p className="text-xl font-black text-green-400">{metric.value}</p>
                  </div>
                ))}
              </div>

              {/* Executive Abstract */}
              <div className="border-l-2 border-green-500 pl-5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Executive Brief
                </h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {activeMemo.memo.summary}
                </p>
              </div>

              {/* Architectural Implementation Points */}
              <div className="bg-[#090909] border border-white/10 p-5 sm:p-6 rounded-sm space-y-4">
                <h4 className="text-xs font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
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
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                  Reference Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeMemo.memo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogHighlightsSection;
