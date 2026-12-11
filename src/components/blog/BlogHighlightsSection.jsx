import { useState, useEffect } from 'react';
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
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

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
    <section
      id="engineering-highlights"
      className="py-16 md:py-24 bg-[#F7F9FC] border-y border-[#E8ECF3] relative overflow-hidden"
    >
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <Reveal direction="left" className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#0894CC] uppercase mb-3">
              Technical Benchmarks
            </p>
            <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
              Engineering <span className="text-[#0894CC]">Highlights</span>
            </h2>
            <p className="text-[#667085] text-sm md:text-base mt-3 leading-relaxed">
              A synthesis of systemic architectural paradigms, performance metrics, and technological principles driving our digital products.
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 border border-[#F28533]/25 bg-[#FFF3E8] rounded-full text-xs font-semibold tracking-wider text-[#F28533]">
              <Activity className="w-3.5 h-3.5" />
              <span>Live Benchmarks</span>
            </span>
          </Reveal>
        </div>

        {/* Highlights Grid */}
        <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {highlights.map((item, index) => {
            const IconComp = item.icon;
            return (
              <StaggerItem key={index} direction="up" className="h-full">
                <div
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
                  className="group relative overflow-hidden bg-white border border-[#E8ECF3] hover:border-[#0894CC]/50 hover:-translate-y-1.5 hover:shadow-lg shadow-xs p-6 rounded-2xl flex flex-col transition-all duration-300 cursor-pointer focus:outline-none focus:border-[#0894CC] h-full"
                >
                <div className="flex-1 flex flex-col relative z-10">
                  {/* Top Meta */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider mb-5">
                    <span className="text-[#0894CC] shrink-0">{item.tag}</span>
                    <span className="text-[#667085] text-right truncate">{item.category}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-[#E6F5FB] flex items-center justify-center text-[#0894CC] mb-5 group-hover:bg-[#0894CC] group-hover:text-white transition-colors duration-300 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.25rem] xl:min-h-[4.5rem] 2xl:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#667085] text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row */}
                <div className="mt-auto pt-5 border-t border-[#E8ECF3] relative z-10">
                  <div className="flex flex-row xl:flex-col 2xl:flex-row items-center xl:items-start 2xl:items-center justify-between gap-2 xl:gap-1 2xl:gap-2 mb-4">
                    <span className="text-[11px] font-semibold text-[#667085] uppercase tracking-wider shrink-0">
                      Target Metric
                    </span>
                    <span className="text-xs font-bold text-[#0894CC] whitespace-nowrap">
                      {item.stat}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMemo(item);
                    }}
                    className="inline-flex items-center gap-2 text-[#202B45] text-xs font-semibold tracking-wide group-hover:text-[#0894CC] transition-colors cursor-pointer"
                  >
                    <span>Read Full Memo</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>

                {/* Decorative Number */}
                <div className="absolute bottom-2 right-4 text-5xl font-bold text-[#F7F9FC] pointer-events-none group-hover:text-[#E6F5FB] transition-colors duration-300">
                  0{index + 1}
                </div>
              </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Telemetry Stats Bar */}
        <div className="mt-12 p-6 sm:p-8 bg-white border border-[#E8ECF3] shadow-xs rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {telemetryStats.map((stat) => (
            <div key={stat.label} className="flex flex-col justify-between group">
              <p className="text-[#202B45] text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-bold mb-2 tabular-nums tracking-tight whitespace-nowrap group-hover:text-[#0894CC] transition-colors duration-300">
                {stat.value}
              </p>
              <div className="flex items-center gap-2 sm:gap-2.5 mt-auto">
                <div className="w-2 h-2 bg-[#0894CC] rounded-full group-hover:w-4 transition-all duration-300 shrink-0" />
                <span className="text-[#667085] text-[10px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap group-hover:text-[#202B45] transition-colors">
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#202B45]/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveMemo(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="memo-modal-title"
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8ECF3] rounded-2xl shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#E8ECF3] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 bg-[#FFF3E8] border border-[#F28533]/25 text-[#F28533] text-xs font-semibold tracking-wider rounded-full shrink-0">
                  {activeMemo.tag}
                </span>
                <span className="text-xs font-semibold text-[#667085] uppercase tracking-wider truncate">
                  {activeMemo.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveMemo(null)}
                aria-label="Close technical memo"
                className="p-2 rounded-full border border-[#E8ECF3] text-[#667085] hover:border-[#0894CC]/40 hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <p className="text-xs font-bold text-[#0894CC] uppercase tracking-wider mb-2">
                  {activeMemo.memo.subtitle}
                </p>
                <h3
                  id="memo-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-[#202B45] tracking-tight leading-snug mb-2"
                >
                  {activeMemo.title}
                </h3>
                <p className="text-xs text-[#667085] font-medium">{activeMemo.memo.published}</p>
              </div>

              {/* Telemetry Benchmarks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeMemo.memo.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F7F9FC] border border-[#E8ECF3] p-4 rounded-xl"
                  >
                    <p className="text-[11px] font-semibold text-[#667085] uppercase tracking-wider mb-1">
                      {metric.label}
                    </p>
                    <p className="text-xl font-bold text-[#0894CC]">{metric.value}</p>
                  </div>
                ))}
              </div>

              {/* Executive Abstract */}
              <div className="border-l-4 border-[#0894CC] pl-5">
                <h4 className="text-xs font-bold text-[#202B45] uppercase tracking-wider mb-2">
                  Executive Brief
                </h4>
                <p className="text-sm sm:text-base text-[#667085] leading-relaxed">
                  {activeMemo.memo.summary}
                </p>
              </div>

              {/* Architectural Implementation Points */}
              <div className="bg-[#F7F9FC] border border-[#E8ECF3] p-5 sm:p-6 rounded-xl space-y-4">
                <h4 className="text-xs font-bold text-[#0894CC] uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>Core Architectural Specifications</span>
                </h4>
                <ul className="space-y-3">
                  {activeMemo.memo.architecturePoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#202B45] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0894CC] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Stack */}
              <div>
                <p className="text-[11px] font-semibold text-[#667085] uppercase tracking-wider mb-3">
                  Reference Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeMemo.memo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 bg-[#FFF3E8] border border-[#F28533]/20 text-[#202B45] text-xs font-semibold rounded-full"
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
