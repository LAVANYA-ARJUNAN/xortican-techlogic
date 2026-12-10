import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  LayoutGrid,
  CreditCard,
  Database,
  Cloud,
  CheckCircle2,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const LEFT_LAYERS = [
  {
    id: 'auth',
    step: '01',
    tag: 'Security & Access',
    side: 'left',
    row: 0,
    icon: ShieldCheck,
    title: 'Role-Based Auth & APIs',
    desc: 'JWT authentication, permission guards, and validated REST endpoint contracts.',
    stack: ['JWT', 'RBAC', 'REST APIs'],
    metric: 'Zero-Trust Edge',
    coreNote: 'Every request is authenticated, rate-limited, and schema-verified before reaching business logic.',
  },
  {
    id: 'ui',
    step: '02',
    tag: 'Frontend System',
    side: 'left',
    row: 1,
    icon: LayoutGrid,
    title: 'Modular React UI',
    desc: 'Clean, reusable component libraries built for responsive multi-screen fidelity.',
    stack: ['React 19', 'Tailwind', 'Design Tokens'],
    metric: '60 FPS Responsive',
    coreNote: 'Composable design tokens and shared UI primitives keep desktop, tablet, and mobile interfaces consistent.',
  },
  {
    id: 'integrations',
    step: '03',
    tag: 'Third-Party Hooks',
    side: 'left',
    row: 2,
    icon: CreditCard,
    title: 'Payment & Email APIs',
    desc: 'Verified payment gateway hooks, notification triggers, and third-party syncs.',
    stack: ['Webhooks', 'Payments', 'SMTP / Events'],
    metric: 'Idempotent Sync',
    coreNote: 'Signed webhook verification and retry queues guarantee reliable billing, receipts, and external events.',
  },
];

const RIGHT_LAYERS = [
  {
    id: 'data',
    step: '04',
    tag: 'Persistence',
    side: 'right',
    row: 0,
    icon: Database,
    title: 'Structured Data Layer',
    desc: 'Normalized PostgreSQL and MongoDB schemas with predictable input validation.',
    stack: ['PostgreSQL', 'MongoDB', 'Indexing'],
    metric: 'ACID Reliable',
    coreNote: 'Indexed relational & document models enforce referential integrity and fast query response times.',
  },
  {
    id: 'cloud',
    step: '05',
    tag: 'Infrastructure',
    side: 'right',
    row: 1,
    icon: Cloud,
    title: 'Cloud & CI/CD Ready',
    desc: 'Dockerized deployments, GitHub Actions pipelines, and scheduled backups.',
    stack: ['Docker', 'GitHub Actions', 'Auto-Backups'],
    metric: 'Zero-Downtime',
    coreNote: 'Containerized builds flow through automated staging checks into cloud production with instant rollback.',
  },
  {
    id: 'qa',
    step: '06',
    tag: 'Quality Gates',
    side: 'right',
    row: 2,
    icon: CheckCircle2,
    title: 'Automated QA & Testing',
    desc: 'Playwright, Jest, and ESLint verification before every production release.',
    stack: ['Playwright', 'Jest', 'ESLint'],
    metric: 'CI Verified',
    coreNote: 'End-to-end browser flows, unit assertions, and lint gates run automatically on every commit.',
  },
];

const ALL_LAYERS = [...LEFT_LAYERS, ...RIGHT_LAYERS];

const LEFT_PATHS = [
  'M 10 18 C 34 18, 36 50, 50 50',
  'M 10 50 L 50 50',
  'M 10 82 C 34 82, 36 50, 50 50',
];

const RIGHT_PATHS = [
  'M 90 18 C 66 18, 64 50, 50 50',
  'M 90 50 L 50 50',
  'M 90 82 C 66 82, 64 50, 50 50',
];

const EngineeringLifecycle = () => {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState('auth');
  const activeLayer = ALL_LAYERS.find((layer) => layer.id === activeId) || LEFT_LAYERS[0];
  const ActiveIcon = activeLayer.icon;

  const renderLayerCard = (item) => {
    const Icon = item.icon;
    const isActive = item.id === activeId;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setActiveId(item.id)}
        onMouseEnter={() => setActiveId(item.id)}
        className={`w-full text-left rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
          isActive
            ? 'bg-white border-[#0894CC] shadow-[0_14px_34px_-8px_rgba(8,148,204,0.22)] -translate-y-0.5'
            : 'bg-white/95 border-[#E8ECF3] shadow-xs hover:border-[#0894CC]/50 hover:shadow-md'
        }`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-1 transition-all duration-300 ${
            isActive ? 'bg-[#0894CC]' : 'bg-transparent group-hover:bg-[#0894CC]/40'
          }`}
        />

        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isActive
                ? 'bg-[#0894CC] text-white shadow-sm'
                : 'bg-[#E6F5FB] text-[#0894CC] group-hover:bg-[#0894CC] group-hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  isActive ? 'text-[#F28533]' : 'text-[#667085]'
                }`}
              >
                {item.step} · {item.tag}
              </span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-[#E6F5FB] text-[#0894CC]' : 'bg-[#F7F9FC] text-[#667085]'
                }`}
              >
                {item.metric}
              </span>
            </div>

            <h3
              className={`font-bold text-sm sm:text-[15px] mb-1 transition-colors ${
                isActive ? 'text-[#0894CC]' : 'text-[#202B45] group-hover:text-[#0894CC]'
              }`}
            >
              {item.title}
            </h3>

            <p className="text-[#667085] text-xs leading-relaxed mb-3">{item.desc}</p>

            <div className="flex flex-wrap gap-1.5">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    isActive
                      ? 'bg-[#F7F9FC] border-[#0894CC]/30 text-[#202B45]'
                      : 'bg-[#F7F9FC] border-[#E8ECF3] text-[#667085]'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section className="bg-gradient-to-b from-white via-[#F9FBFD] to-white py-16 md:py-24 relative overflow-hidden border-b border-[#E8ECF3]">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533] animate-pulse" />
              <span>Interactive System Blueprint</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
              System <span className="text-[#0894CC]">Architecture.</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.14}>
            <p className="text-[#667085] text-sm md:text-base max-w-2xl mx-auto">
              Select any layer below to inspect how UI components, API security, data storage, and CI/CD pipelines connect into one production-ready core.
            </p>
          </Reveal>
        </div>

        {/* Desktop Interactive Hub: 3 Left + Central Dynamic Core + 3 Right */}
        <Reveal direction="none" className="hidden lg:block relative max-w-6xl mx-auto">
          {/* Animated SVG Connector Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {LEFT_LAYERS.map((layer, idx) => {
              const active = layer.id === activeId;
              return (
                <path
                  key={layer.id}
                  d={LEFT_PATHS[idx]}
                  fill="none"
                  stroke={active ? '#0894CC' : '#CBD5E1'}
                  strokeWidth={active ? '0.55' : '0.3'}
                  strokeDasharray={active ? 'none' : '1.2 1.2'}
                  className="transition-all duration-300"
                />
              );
            })}
            {RIGHT_LAYERS.map((layer, idx) => {
              const active = layer.id === activeId;
              return (
                <path
                  key={layer.id}
                  d={RIGHT_PATHS[idx]}
                  fill="none"
                  stroke={active ? '#0894CC' : '#CBD5E1'}
                  strokeWidth={active ? '0.55' : '0.3'}
                  strokeDasharray={active ? 'none' : '1.2 1.2'}
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-8 xl:gap-12 items-center">
            <Reveal direction="left" className="space-y-4">{LEFT_LAYERS.map(renderLayerCard)}</Reveal>

            {/* Central Active Core Hub */}
            <Reveal direction="scale" delay={0.1} className="flex items-center justify-center px-2">
              <div className="relative w-80 h-80 rounded-full bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.22)] flex items-center justify-center p-5">
                <div className="absolute inset-2 rounded-full border border-dashed border-[#0894CC]/35 animate-[spin_28s_linear_infinite]" />
                <div className="absolute inset-0 rounded-full border-t-2 border-[#0894CC]/70 animate-[spin_12s_linear_infinite]" />

                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#202B45] via-[#1B2A4A] to-[#111C33] text-white flex flex-col items-center justify-center text-center px-7 py-6 shadow-inner">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0894CC]/20 border border-[#0894CC]/40 text-[#38BDF8] text-[10px] font-bold uppercase tracking-wider mb-2.5">
                    <Activity className="w-3 h-3" />
                    <span>Layer {activeLayer.step} Active</span>
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-[#0894CC]/20 border border-[#0894CC]/40 text-[#38BDF8] flex items-center justify-center mb-2.5">
                    <ActiveIcon className="w-5 h-5" />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F28533]">
                    Xortican Core
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug mt-0.5 mb-2">
                    {activeLayer.title}
                  </h3>
                  <p className="text-[11.5px] text-slate-300 leading-relaxed line-clamp-3">
                    {activeLayer.coreNote}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="space-y-4">{RIGHT_LAYERS.map(renderLayerCard)}</Reveal>
          </div>
        </Reveal>

        {/* Tablet & Mobile Interactive View */}
        <div className="lg:hidden space-y-6">
          <div className="rounded-2xl bg-gradient-to-br from-[#202B45] to-[#111C33] text-white p-6 shadow-lg border border-[#202B45]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0894CC]/20 border border-[#0894CC]/40 text-[#38BDF8] text-[10px] font-bold uppercase tracking-wider">
                <Activity className="w-3 h-3" />
                <span>Xortican Full-Stack Core · Layer {activeLayer.step}</span>
              </span>
              <span className="text-[11px] font-bold text-[#F28533]">{activeLayer.metric}</span>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0894CC] text-white flex items-center justify-center shrink-0">
                <ActiveIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{activeLayer.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeLayer.coreNote}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALL_LAYERS.map(renderLayerCard)}
          </div>
        </div>

        {/* Action Footer */}
        <Reveal direction="up" delay={0.1} className="mt-12 md:mt-14 max-w-4xl mx-auto rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-[#202B45]">
              Need a custom full-stack architecture for your product?
            </p>
            <p className="text-xs text-[#667085] mt-0.5">
              We design scalable APIs, clean React systems, and automated CI/CD pipelines tailored to your roadmap.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0894CC] hover:bg-[#0679A8] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.35)] cursor-pointer shrink-0"
          >
            <span>Discuss Architecture</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default EngineeringLifecycle;
