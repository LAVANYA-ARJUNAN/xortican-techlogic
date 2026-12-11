import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MOTION_EASE } from '../common/motionConfig';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Gauge,
  Globe,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Lightbulb,
  Palette,
  Repeat,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';

const DOMAIN_ROUTES = {
  'Core Services': '/services',
  Strategy: '/strategy',
  Engineering: '/engineering',
  Design: '/design',
  'AI & Data': '/ai-and-data',
};

const CORE_SERVICES_LIST = [
  { label: 'Website Development', to: '/services/website-development', icon: Globe },
  { label: 'E-Commerce Development', to: '/services/e-commerce-development', icon: ShoppingCart },
  { label: 'UI/UX Design', to: '/services/uiux-design', icon: Palette },
  { label: 'Custom Web Applications', to: '/services/custom-web-applications', icon: LayoutDashboard },
  { label: 'SEO & Website Optimization', to: '/services/seo-and-website-optimization', icon: Gauge },
  { label: 'Website Maintenance', to: '/services/website-maintenance', icon: ShieldCheck },
];

const STRATEGY_ITEMS = [
  {
    label: 'Digital Product Strategy',
    to: '/services/digital-product-strategy',
    desc: 'MVP priorities, milestone plans, and clear product roadmaps.',
    icon: Compass,
  },
  {
    label: 'Product Discovery',
    to: '/services/product-discovery',
    desc: 'User journey mapping, stakeholder alignment, and scope specs.',
    icon: Search,
  },
  {
    label: 'Rapid Prototyping',
    to: '/services/rapid-prototyping',
    desc: 'Clickable Figma wireframes to validate flows before coding.',
    icon: Layers,
  },
  {
    label: 'Technology Strategy',
    to: '/services/technology-strategy',
    desc: 'Stack audits, integration blueprints, and upgrade planning.',
    icon: Cpu,
  },
];

const ENGINEERING_GROUPS = [
  {
    groupTitle: 'Application & UI Engineering',
    accent: 'border-[#A855F7]',
    items: [
      {
        label: 'Frontend Development',
        to: '/services/frontend-development',
        stack: 'React · Next.js · Tailwind',
        icon: Code2,
      },
      {
        label: 'Web Development',
        to: '/services/web-development',
        stack: 'Node.js · MongoDB · SQL',
        icon: Server,
      },
      {
        label: 'Mobile Apps',
        to: '/services/mobile-apps',
        stack: 'React Native · Flutter',
        icon: Smartphone,
      },
    ],
  },
  {
    groupTitle: 'Infrastructure & Quality',
    accent: 'border-[#22D3EE]',
    items: [
      {
        label: 'Cloud Architecture',
        to: '/services/cloud-architecture',
        stack: 'AWS · Docker · CI/CD',
        icon: Cloud,
      },
      {
        label: 'Quality Assurance',
        to: '/services/quality-assurance',
        stack: 'Playwright · Jest · QA',
        icon: ShieldCheck,
      },
    ],
  },
];

const DESIGN_ITEMS = [
  {
    label: 'UI/UX Design',
    to: '/services/uiux-design',
    desc: 'User-friendly interfaces, wireframes, and Figma systems.',
    tag: 'Interfaces',
    icon: Palette,
  },
  {
    label: 'Brand Identity',
    to: '/services/brand-identity',
    desc: 'Color semantics, typography, and digital visual kits.',
    tag: 'Visual DNA',
    icon: Sparkles,
  },
  {
    label: 'Product Design',
    to: '/services/product-design',
    desc: 'Multi-screen SaaS portals and dashboard UX craft.',
    tag: 'Product UI',
    icon: LayoutGrid,
  },
  {
    label: 'User Research',
    to: '/services/user-research',
    desc: 'Heuristic UX audits and practical task walkthroughs.',
    tag: 'Insights',
    icon: Users,
  },
];

const AI_DATA_GROUPS = [
  {
    groupTitle: 'Applied AI & LLMs',
    badgeClass: 'bg-[#2D1B4E] text-[#A855F7]',
    items: [
      {
        label: 'Machine Learning',
        to: '/services/machine-learning',
        desc: 'Predictive models & FastAPI endpoints.',
        icon: BrainCircuit,
      },
      {
        label: 'Generative AI',
        to: '/services/generative-ai',
        desc: 'RAG knowledge search & document workflows.',
        icon: Bot,
      },
    ],
  },
  {
    groupTitle: 'Data & Analytics',
    badgeClass: 'bg-[#16243B] text-[#22D3EE]',
    items: [
      {
        label: 'Data Analytics',
        to: '/services/data-analytics',
        desc: 'Interactive KPI dashboards & reporting.',
        icon: BarChart3,
      },
      {
        label: 'Big Data',
        to: '/services/big-data',
        desc: 'Structured ETL & indexed storage pipelines.',
        icon: Database,
      },
    ],
  },
];

const METHODS_LIST = [
  {
    label: 'Design Thinking',
    to: '/methods/design-thinking',
    desc: 'User discovery & early wireframes before code.',
    icon: Lightbulb,
  },
  {
    label: 'Lean Product Development',
    to: '/methods/lean-product-development',
    desc: 'Focused MVPs refined with real user feedback.',
    icon: Repeat,
  },
  {
    label: 'Agile Delivery',
    to: '/methods/agile-delivery',
    desc: 'Transparent sprints & regular milestone demos.',
    icon: Zap,
  },
];

const CategoryHeader = ({ kicker, domain, pathname, onClose }) => {
  const isOverviewActive = pathname === DOMAIN_ROUTES[domain];
  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <h4 className="text-[#9CA3AF] text-xs font-bold uppercase tracking-[0.2em]">
        {kicker}
      </h4>
      <Link
        to={DOMAIN_ROUTES[domain]}
        onClick={onClose}
        className={`text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
          isOverviewActive
            ? 'px-2.5 py-1 rounded-full bg-[#2D1B4E] text-[#A855F7] border border-[#A855F7]/30'
            : 'text-[#A855F7] hover:text-[#9333EA]'
        }`}
      >
        <span>Explore Overview</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
};

const DOMAIN_ITEM_ROUTES = {
  'Core Services': CORE_SERVICES_LIST.map((item) => item.to),
  Strategy: STRATEGY_ITEMS.map((item) => item.to),
  Engineering: ENGINEERING_GROUPS.flatMap((group) => group.items.map((item) => item.to)),
  Design: DESIGN_ITEMS.map((item) => item.to),
  'AI & Data': AI_DATA_GROUPS.flatMap((group) => group.items.map((item) => item.to)),
};

const ServicesMegaMenu = ({ activeTab, setActiveTab, onClose }) => {
  const { pathname } = useLocation();
  const categories = Object.keys(DOMAIN_ROUTES);

  const isRouteInDomain = (domain) =>
    pathname === DOMAIN_ROUTES[domain] || (DOMAIN_ITEM_ROUTES[domain] || []).includes(pathname);

  const renderCenterPanel = () => {
    switch (activeTab) {
      case 'Core Services':
        return (
          <div>
            <CategoryHeader
              kicker="Web & Digital Services"
              domain="Core Services"
              pathname={pathname}
              onClose={onClose}
            />
            <ul className="space-y-2">
              {CORE_SERVICES_LIST.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className={`group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-[#2D1B4E] border-[#A855F7]/35'
                          : 'border-transparent hover:bg-[#0B0816]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-[#A855F7] text-white'
                              : 'bg-[#2D1B4E] text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span
                          className={`text-sm font-semibold transition-colors truncate ${
                            isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-all shrink-0 ${
                          isActive
                            ? 'text-[#A855F7] translate-x-0.5'
                            : 'text-[#9CA3AF]/50 group-hover:text-[#A855F7] group-hover:translate-x-0.5'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );

      case 'Strategy':
        return (
          <div>
            <CategoryHeader
              kicker="Strategic Capabilities"
              domain="Strategy"
              pathname={pathname}
              onClose={onClose}
            />
            <div className="grid grid-cols-2 gap-3.5">
              {STRATEGY_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`group p-4 rounded-xl border transition-all flex flex-col justify-between ${
                      isActive
                        ? 'bg-[#2D1B4E]/70 border-[#A855F7] shadow-xs'
                        : 'bg-[#0B0816] border-white/10 hover:bg-[#120D24] hover:border-[#A855F7]/50'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                          isActive
                            ? 'bg-[#A855F7] text-white'
                            : 'bg-[#16243B] text-[#22D3EE] group-hover:bg-[#A855F7] group-hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h5
                        className={`text-sm font-bold transition-colors mb-1 ${
                          isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                        }`}
                      >
                        {item.label}
                      </h5>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        );

      case 'Engineering':
        return (
          <div>
            <CategoryHeader
              kicker="Technical Capabilities"
              domain="Engineering"
              pathname={pathname}
              onClose={onClose}
            />
            <div className="space-y-4">
              {ENGINEERING_GROUPS.map((group) => (
                <div key={group.groupTitle} className={`border-l-2 ${group.accent} pl-3.5`}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-2">
                    {group.groupTitle}
                  </p>
                  <div className="space-y-2">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className={`group flex items-center justify-between gap-3 px-3 py-2 rounded-xl border transition-all ${
                            isActive
                              ? 'border-[#A855F7] bg-[#2D1B4E]/60 shadow-xs'
                              : 'border-white/10 bg-[#120D24] hover:border-[#A855F7]/50 hover:bg-[#0B0816]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                isActive ? 'bg-[#A855F7] text-white' : 'bg-[#2D1B4E] text-[#A855F7]'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                            <span
                              className={`text-xs font-bold transition-colors truncate ${
                                isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border shrink-0 transition-colors ${
                              isActive
                                ? 'bg-[#120D24] border-[#A855F7]/30 text-[#A855F7]'
                                : 'bg-[#0B0816] border-white/10 text-[#9CA3AF]'
                            }`}
                          >
                            {item.stack}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'Design':
        return (
          <div>
            <CategoryHeader
              kicker="Design Studio"
              domain="Design"
              pathname={pathname}
              onClose={onClose}
            />
            <div className="grid grid-cols-2 gap-3.5">
              {DESIGN_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={`group p-4 rounded-xl border border-t-2 border-t-[#A855F7] transition-all ${
                      isActive
                        ? 'bg-[#2D1B4E]/60 border-[#A855F7] shadow-xs'
                        : 'bg-[#120D24] border-white/10 hover:border-[#A855F7] hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                          isActive ? 'bg-[#A855F7] text-white' : 'bg-[#16243B] text-[#22D3EE]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? 'bg-[#120D24] text-[#A855F7]' : 'bg-[#0B0816] text-[#9CA3AF]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <h5
                      className={`text-sm font-bold transition-colors mb-1 ${
                        isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                      }`}
                    >
                      {item.label}
                    </h5>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.desc}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        );

      case 'AI & Data':
        return (
          <div>
            <CategoryHeader
              kicker="AI & Data Intelligence"
              domain="AI & Data"
              pathname={pathname}
              onClose={onClose}
            />
            <div className="grid grid-cols-2 gap-4">
              {AI_DATA_GROUPS.map((group) => (
                <div
                  key={group.groupTitle}
                  className="p-4 rounded-xl bg-[#0B0816] border border-white/10 space-y-3"
                >
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${group.badgeClass}`}
                  >
                    {group.groupTitle}
                  </span>
                  <div className="space-y-2.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className={`group block p-3 rounded-lg border transition-colors ${
                            isActive
                              ? 'bg-[#2D1B4E]/70 border-[#A855F7]'
                              : 'bg-[#120D24] border-white/10 hover:border-[#A855F7]/50'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className="w-4 h-4 text-[#A855F7] shrink-0" />
                            <span
                              className={`text-xs font-bold transition-colors ${
                                isActive ? 'text-[#A855F7]' : 'text-white group-hover:text-[#A855F7]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#9CA3AF] leading-relaxed">{item.desc}</p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: MOTION_EASE }}
      className="absolute top-full left-0 w-full max-h-[calc(100vh-80px)] overflow-y-auto bg-[#120D24] border border-white/10 rounded-b-2xl shadow-[0_20px_50px_rgba(0,0,0,0.10)] flex min-h-96"
    >
      {/* 1. Left Side: Service Domains (Preserved Layout) */}
      <div className="w-1/4 xl:w-1/3 border-r border-white/10 py-6 xl:py-8 px-4 xl:px-10 bg-[#0B0816]">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9CA3AF] mb-6">
          Service Domains
        </p>
        <ul className="space-y-3">
          {categories.map((category) => {
            const domainHasCurrentRoute = isRouteInDomain(category);
            return (
              <li
                key={category}
                onMouseEnter={() => setActiveTab(category)}
                onClick={() => setActiveTab(category)}
                className={`text-base font-semibold flex justify-between items-center px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  activeTab === category
                    ? 'bg-[#2D1B4E] text-[#A855F7]'
                    : domainHasCurrentRoute
                      ? 'bg-[#120D24] text-[#A855F7] border border-[#A855F7]/25'
                      : 'text-white hover:bg-[#120D24] hover:text-[#A855F7]'
                }`}
              >
                <Link
                  to={DOMAIN_ROUTES[category]}
                  onClick={onClose}
                  className="grow flex items-center gap-2"
                >
                  <span>{category}</span>
                  {domainHasCurrentRoute && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
                  )}
                </Link>
                {activeTab === category && <ArrowRight className="w-4 h-4 text-[#A855F7] shrink-0" />}
              </li>
            );
          })}
        </ul>
      </div>

      {/* 2 & 3. Center Category Layout + Consistent Right Explore & Methods */}
      <div className="w-3/4 xl:w-2/3 py-6 xl:py-8 px-5 xl:px-10 grid grid-cols-12 gap-5 xl:gap-8 bg-[#120D24] items-start">
        <div className="col-span-7">{renderCenterPanel()}</div>

        <div className="col-span-5 border-l border-white/10 pl-5 xl:pl-7 h-full flex flex-col justify-between">
          <div>
            <h4 className="text-[#9CA3AF] text-xs font-bold uppercase tracking-[0.2em] mb-5">
              Explore &amp; Methods
            </h4>

            {/* Prominent Explore All Services Card */}
            <Link
              to="/services"
              onClick={onClose}
              className={`group block p-3.5 rounded-xl border transition-all mb-5 ${
                pathname === '/services'
                  ? 'bg-[#2D1B4E] border-[#A855F7] shadow-xs'
                  : 'bg-[#2D1B4E]/60 border-[#A855F7]/25 hover:bg-[#2D1B4E] hover:border-[#A855F7]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-[#A855F7] uppercase tracking-wider">
                  Explore All Services
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#A855F7] group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-xs text-white font-medium leading-relaxed">
                Browse all 6 core web, app, UI/UX, and support offerings.
              </p>
            </Link>

            {/* Consistent Methods List */}
            <ul className="space-y-3">
              {METHODS_LIST.map((method) => {
                const Icon = method.icon;
                const isMethodActive = pathname === method.to;
                return (
                  <li key={method.to}>
                    <Link
                      to={method.to}
                      onClick={onClose}
                      className={`group flex items-start gap-3 p-2.5 rounded-xl border transition-colors ${
                        isMethodActive
                          ? 'bg-[#16243B]/80 border-[#22D3EE]/40'
                          : 'border-transparent hover:bg-[#0B0816]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isMethodActive
                            ? 'bg-[#22D3EE] text-white'
                            : 'bg-[#16243B] text-[#22D3EE]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold transition-colors ${
                            isMethodActive
                              ? 'text-[#22D3EE]'
                              : 'text-white group-hover:text-[#22D3EE]'
                          }`}
                        >
                          {method.label}
                        </p>
                        <p className="text-xs text-[#9CA3AF] leading-snug mt-0.5">{method.desc}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesMegaMenu;
