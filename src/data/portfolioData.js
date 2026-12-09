import instituteCrmImg from '../assets/portfolio/institute-crm-dashboard.jpg';
import nexatradeImg from '../assets/portfolio/nexatrade-platform.jpg';
import healthsyncImg from '../assets/portfolio/healthsync-mobile.jpg';
import luminaryImg from '../assets/portfolio/luminary-brand-os.jpg';
import vaultaiImg from '../assets/portfolio/vaultai-document-intelligence.jpg';
import cloudshieldImg from '../assets/portfolio/cloudshield-infrastructure.jpg';
import eduverseImg from '../assets/portfolio/eduverse-learning-platform.jpg';
import retailpulseImg from '../assets/portfolio/retailpulse-analytics.jpg';
import striaImg from '../assets/portfolio/stria-design-system.jpg';
import fleetTrackImg from '../assets/portfolio/fleettrack-mobile.jpg';

export const PORTFOLIO_FILTERS = ['All', 'Web App', 'Mobile', 'AI & Data', 'UI/UX', 'Cloud'];

export const PROJECTS = [
  {
    id: 10,
    slug: 'institute-crm-erp-admin-panel',
    title: 'Institute CRM & ERP Admin Panel',
    category: 'Web App',
    tech: ['React', 'Tailwind CSS', 'Vite', 'REST API', 'CRM', 'ERP'],
    description:
      'A modern Institute CRM & ERP Admin Panel designed to manage students, staff, admissions, academic activities, and institutional operations through a centralized dashboard.',
    image: instituteCrmImg,
    result: 'Centralized campus ops',
    year: '2026',
    demoPath: '/portfolio/institute-crm-erp-admin-panel/demo',
    client: 'CloudSwan Education',
    duration: '12 Weeks',
    role: 'Full-Stack Web Application & Admin Dashboard UX',
    overview:
      'A modern Institute CRM & ERP Admin Panel designed to manage students, staff, admissions, academic activities, and institutional operations through a centralized dashboard. Built for speed and daily administrative clarity, it unifies inquiries, enrollments, faculty schedules, attendance, and institutional reporting in one secure web workspace.',
    challenge:
      'Educational institutes often struggle with disconnected spreadsheets, manual admission follow-ups, scattered student records, and separate tools for faculty coordination, attendance, and fee tracking—creating delays and data inconsistencies across departments.',
    solution:
      'We designed and engineered a unified React and Tailwind CSS admin control panel with modular role-based dashboards, streamlined admission pipelines, centralized student and staff directories, and real-time operational analytics accessible from any modern browser.',
    metrics: [
      { value: '100%', label: 'Centralized Operations' },
      { value: '3×', label: 'Faster Admission Workflow' },
      { value: '24/7', label: 'Cloud Admin Access' },
    ],
    highlights: [
      {
        title: 'Student Lifecycle & Records',
        detail:
          'Centralized student profiles, course enrollments, batch assignments, attendance logs, and academic history in one searchable directory.',
      },
      {
        title: 'Admissions & Lead CRM Pipeline',
        detail:
          'Structured inquiry capture, counselor follow-up tracking, application status stages, and one-click enrollment onboarding.',
      },
      {
        title: 'Staff & Faculty Administration',
        detail:
          'Unified faculty directory, department roles, subject allocations, timetable coordination, and daily staff activity oversight.',
      },
      {
        title: 'Academic Activities & Scheduling',
        detail:
          'Course and batch management, class schedules, attendance monitoring, and academic calendar coordination across cohorts.',
      },
      {
        title: 'Fee & Institutional Operations',
        detail:
          'Streamlined fee tracking, payment status visibility, operational workflows, and organized institutional record-keeping.',
      },
      {
        title: 'Centralized Analytics & Responsive UI',
        detail:
          'Real-time KPI summaries, enrollment and revenue trend charts, and a responsive layout built for desktop, tablet, and mobile screens.',
      },
    ],
    modules: [
      'Executive Overview Dashboard',
      'Student Directory & Profiles',
      'Admissions & Inquiry CRM',
      'Staff & Faculty Management',
      'Courses & Batch Scheduling',
      'Attendance & Academic Logs',
      'Fee & Finance Tracking',
      'Role-Based Admin Controls',
    ],
    gallery: [
      {
        url: instituteCrmImg,
        caption: 'Centralized Institute CRM & ERP Admin Panel overview dashboard',
      },
      {
        url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=85&w=1200&auto=format&fit=crop',
        caption: 'Campus academic operations and admissions team collaboration',
      },
    ],
  },
  {
    id: 1,
    slug: 'nexatrade-platform',
    title: 'NexaTrade Platform',
    category: 'Web App',
    tech: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],
    description:
      'A high-frequency trading dashboard with real-time data visualization, automated alerts, and AI-powered market insights.',
    image: nexatradeImg,
    result: '3× faster order execution',
    year: '2026',
    client: 'NexaTrade Financial Group',
    duration: '14 Weeks',
    role: 'Product Architecture, Frontend & Real-Time Engineering',
    overview:
      'NexaTrade needed a next-generation institutional trading terminal capable of streaming sub-second market ticks, executing multi-leg orders, and surfacing AI-driven anomaly alerts without browser lag.',
    challenge:
      'Their legacy desktop-bound portal suffered from 800ms+ UI freezes during market open spikes, fragmented order books, and no unified alerting workflow for quantitative analysts.',
    solution:
      'We engineered a React + WebSocket streaming architecture backed by a Node.js ingestion layer and PostgreSQL time-series partitioning. Custom canvas-accelerated candlestick charts and optimistic order routing cut execution latency by 3×.',
    metrics: [
      { value: '3×', label: 'Faster Order Execution' },
      { value: '<45ms', label: 'Live Tick Render Latency' },
      { value: '99.98%', label: 'Market-Hours Uptime' },
    ],
    highlights: [
      {
        title: 'Sub-Second WebSocket Engine',
        detail: 'Batched delta updates and worker-thread parsing keep 60fps chart rendering even at 10,000+ ticks/sec.',
      },
      {
        title: 'AI Market Anomaly Alerts',
        detail: 'Automated volatility and liquidity-shift triggers notify desks in real time with actionable context.',
      },
      {
        title: 'Modular Workspace Grid',
        detail: 'Traders save custom multi-monitor layouts for order books, depth charts, and execution tickets.',
      },
      {
        title: 'Audit-Ready Execution Logs',
        detail: 'Immutable PostgreSQL event trails satisfy strict financial compliance and post-trade analysis.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop',
        caption: 'Live multi-asset candlestick telemetry & order-book depth view',
      },
      {
        url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=85&w=1200&auto=format&fit=crop',
        caption: 'Live market ticker execution and technical analysis desk',
      },
    ],
  },
  {
    id: 2,
    slug: 'healthsync-mobile',
    title: 'HealthSync Mobile',
    category: 'Mobile',
    tech: ['React Native', 'Firebase', 'ML Kit', 'HealthKit'],
    description:
      'A cross-platform health & wellness app integrating wearable data, AI diagnostics, and personalized care plans.',
    image: healthsyncImg,
    result: '500K+ active users',
    year: '2026',
    client: 'HealthSync Care Networks',
    duration: '16 Weeks',
    role: 'Cross-Platform Mobile Engineering & AI Integration',
    overview:
      'HealthSync connects patients, clinicians, and wearable biosensors into a single mobile experience—turning raw biometric streams into daily, clinician-approved care routines.',
    challenge:
      'Patients struggled with disconnected wearable apps and confusing lab reports, while clinicians lacked continuous visibility between quarterly checkups.',
    solution:
      'We built a unified React Native application syncing Apple HealthKit and Google Fit streams to Firebase with on-device ML Kit triage, surfacing early risk trends and one-tap tele-consultations.',
    metrics: [
      { value: '500K+', label: 'Active Monthly Patients' },
      { value: '4.8★', label: 'App Store & Play Rating' },
      { value: '42%', label: 'Higher Care Plan Adherence' },
    ],
    highlights: [
      {
        title: 'Continuous Wearable Sync',
        detail: 'Background synchronization for heart rate, SpO2, sleep stages, and activity across iOS and Android.',
      },
      {
        title: 'On-Device ML Triage',
        detail: 'Privacy-preserving ML Kit models flag irregular biometric patterns before syncing summaries.',
      },
      {
        title: 'Personalized Care Pathways',
        detail: 'Adaptive daily checklists, medication reminders, and progress milestones tailored per patient.',
      },
      {
        title: 'Encrypted Clinician Portal',
        detail: 'HIPAA-aligned data pipelines let care teams review longitudinal vitals in seconds.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=85&w=1200&auto=format&fit=crop',
        caption: 'Clinician-connected mobile health workflows and remote care triage',
      },
      {
        url: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=1200&auto=format&fit=crop',
        caption: 'Real-time biometric tracking and patient wellness insights',
      },
    ],
  },
  {
    id: 3,
    slug: 'luminary-brand-os',
    title: 'Luminary Brand OS',
    category: 'UI/UX',
    tech: ['Figma', 'Design System', 'Storybook', 'React'],
    description:
      'A complete brand operating system for a Series-B SaaS startup — from design language to full component library.',
    image: luminaryImg,
    result: '40% faster product delivery',
    year: '2025',
    client: 'Luminary Cloud Inc.',
    duration: '10 Weeks',
    role: 'Design Systems, UI/UX Architecture & Storybook Engineering',
    overview:
      'Following their Series-B expansion, Luminary needed a cohesive Brand Operating System to unify marketing, web app, and documentation surfaces under one scalable visual language.',
    challenge:
      'Four autonomous product squads were shipping inconsistent buttons, spacing, and color tokens—creating UX debt and slowing down every new feature release.',
    solution:
      'We authored a token-first Figma architecture synced directly to a versioned React + Storybook component library, complete with accessibility guardrails and interactive usage docs.',
    metrics: [
      { value: '40%', label: 'Faster Feature Delivery' },
      { value: '85+', label: 'Accessible UI Components' },
      { value: '100%', label: 'WCAG AA Compliance' },
    ],
    highlights: [
      {
        title: 'Automated Design Tokens',
        detail: 'Color, typography, elevation, and motion tokens flow seamlessly from Figma into CSS variables.',
      },
      {
        title: 'Interactive Storybook Hub',
        detail: 'Live playgrounds, prop tables, and visual regression snapshots for every UI primitive.',
      },
      {
        title: 'Brand & Motion Guidelines',
        detail: 'Cohesive micro-interaction timing, iconography rules, and editorial layout templates.',
      },
      {
        title: 'Zero-Friction Squad Adoption',
        detail: 'Drop-in npm package versioning allowed all four product teams to migrate in under three weeks.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
        caption: 'Tokenized typography, color palettes, and modular layout grids',
      },
      {
        url: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=85&w=1200&auto=format&fit=crop',
        caption: 'Interactive wireframing, typography scale, and responsive components',
      },
    ],
  },
  {
    id: 4,
    slug: 'vaultai-document-intelligence',
    title: 'VaultAI Document Intelligence',
    category: 'AI & Data',
    tech: ['Python', 'LangChain', 'GPT-4', 'FastAPI'],
    description:
      'An enterprise-grade AI platform that extracts, classifies, and summarizes legal and financial documents at scale.',
    image: vaultaiImg,
    result: '90% reduction in manual review',
    year: '2026',
    client: 'VaultAI Legal & Finance',
    duration: '12 Weeks',
    role: 'AI Pipeline Engineering, RAG Architecture & API Design',
    overview:
      'VaultAI automates due diligence by ingesting thousands of multi-page contracts, filings, and invoices—producing structured clause extractions with verifiable source citations.',
    challenge:
      'Analysts spent weeks manually cross-checking PDFs for indemnity clauses, renewal dates, and financial covenants, with high risk of human oversight.',
    solution:
      'We built an async FastAPI + LangChain retrieval pipeline combining OCR layout parsing, semantic chunking, and GPT-4 structured outputs with exact page-level bounding citations.',
    metrics: [
      { value: '90%', label: 'Less Manual Review Time' },
      { value: '98.4%', label: 'Clause Extraction Accuracy' },
      { value: '50K+', label: 'Documents Processed Daily' },
    ],
    highlights: [
      {
        title: 'Citation-Locked Summaries',
        detail: 'Every AI-generated answer links directly to the highlighted paragraph in the original PDF.',
      },
      {
        title: 'Hybrid Semantic Search',
        detail: 'Vector embeddings paired with keyword filtering deliver instant clause lookup across deal rooms.',
      },
      {
        title: 'Risk & Redline Detection',
        detail: 'Automated playbooks flag non-standard legal terms against corporate compliance baselines.',
      },
      {
        title: 'Enterprise Security Controls',
        detail: 'Tenant-isolated storage, PII redaction, and zero-retention LLM inference endpoints.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=85&w=1200&auto=format&fit=crop',
        caption: 'Structured data extraction metrics and audit-ready summary tables',
      },
      {
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        caption: 'Structured compliance analytics and risk-scoring dashboard',
      },
    ],
  },
  {
    id: 5,
    slug: 'cloudshield-infrastructure',
    title: 'CloudShield Infrastructure',
    category: 'Cloud',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Datadog'],
    description:
      'Zero-downtime cloud migration and auto-scaling architecture for a fintech processing 50M+ transactions monthly.',
    image: cloudshieldImg,
    result: '99.99% uptime achieved',
    year: '2025',
    client: 'CloudShield Pay',
    duration: '18 Weeks',
    role: 'Cloud Architecture, DevOps Automation & Observability',
    overview:
      'CloudShield required a resilient, multi-region AWS foundation capable of absorbing 10× traffic bursts during peak settlement windows without a single dropped transaction.',
    challenge:
      'Legacy single-region VMs required manual scaling, suffered frequent deployment rollbacks, and lacked unified tracing across microservices.',
    solution:
      'We codified their entire infrastructure in Terraform, migrated workloads to multi-AZ Amazon EKS (Kubernetes) clusters with blue/green GitOps deployments, and wired end-to-end Datadog observability.',
    metrics: [
      { value: '99.99%', label: 'Production Availability' },
      { value: '50M+', label: 'Monthly Transactions' },
      { value: '35%', label: 'Cloud Spend Optimized' },
    ],
    highlights: [
      {
        title: 'Infrastructure as Code',
        detail: '100% reproducible Terraform modules across staging, DR, and multi-region production.',
      },
      {
        title: 'Zero-Downtime Blue/Green Releases',
        detail: 'Automated canary health checks roll back faulty deployments before users are impacted.',
      },
      {
        title: 'Predictive Auto-Scaling',
        detail: 'HPA and Karpenter node provisioning scale compute capacity in under 45 seconds.',
      },
      {
        title: 'Full-Stack Observability',
        detail: 'Distributed tracing, SLO burn-rate alerts, and real-time latency heatmaps in Datadog.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=85&w=1200&auto=format&fit=crop',
        caption: 'Multi-region global cloud edge topology and automated failover',
      },
      {
        url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1200&auto=format&fit=crop',
        caption: 'High-throughput network routing and automated failover monitoring',
      },
    ],
  },
  {
    id: 6,
    slug: 'eduverse-learning-platform',
    title: 'EduVerse Learning Platform',
    category: 'Web App',
    tech: ['Next.js', 'GraphQL', 'Stripe', 'AWS'],
    description:
      'A scalable e-learning ecosystem with live classes, AI-powered progress tracking, and gamified learning paths.',
    image: eduverseImg,
    result: '10× student engagement',
    year: '2025',
    client: 'EduVerse Global',
    duration: '14 Weeks',
    role: 'Full-Stack Web Engineering & Interactive UX',
    overview:
      'EduVerse empowers universities and independent educators to host interactive cohorts, live workshops, and adaptive skill assessments for global learners.',
    challenge:
      'Existing LMS tools felt static and uninspiring, leading to high student drop-off rates and clunky subscription billing for international cohorts.',
    solution:
      'We built a fast Next.js + GraphQL platform featuring low-latency live classrooms, adaptive mastery paths, streak gamification, and localized Stripe checkout.',
    metrics: [
      { value: '10×', label: 'Student Engagement Lift' },
      { value: '120K+', label: 'Enrolled Learners' },
      { value: '94%', label: 'Course Completion Rate' },
    ],
    highlights: [
      {
        title: 'Interactive Live Classrooms',
        detail: 'Synchronized whiteboards, breakout rooms, and instant Q&A polls built into the browser.',
      },
      {
        title: 'Adaptive Mastery Tracking',
        detail: 'AI-assisted diagnostics identify knowledge gaps and recommend targeted micro-lessons.',
      },
      {
        title: 'Gamified Cohort Progression',
        detail: 'Skill badges, weekly learning streaks, and peer leaderboards sustain long-term motivation.',
      },
      {
        title: 'Global Multi-Currency Billing',
        detail: 'Automated Stripe subscriptions, cohort seats, and instant certificate verification.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?q=85&w=1200&auto=format&fit=crop',
        caption: 'Interactive live virtual classroom and cohort workshop session',
      },
      {
        url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=85&w=1200&auto=format&fit=crop',
        caption: 'Guided online learning modules and progress tracking interface',
      },
    ],
  },
  {
    id: 7,
    slug: 'retailpulse-analytics',
    title: 'RetailPulse Analytics',
    category: 'AI & Data',
    tech: ['Python', 'Tableau', 'BigQuery', 'dbt'],
    description:
      'A predictive analytics engine for retail chains that forecasts demand, optimizes inventory, and surfaces hidden revenue.',
    image: retailpulseImg,
    result: '28% inventory cost reduction',
    year: '2026',
    client: 'RetailPulse Commerce',
    duration: '12 Weeks',
    role: 'Data Engineering, Forecasting Models & BI Dashboards',
    overview:
      'RetailPulse unifies POS, e-commerce, and supply-chain telemetry across 400+ retail locations to predict SKU-level demand weeks in advance.',
    challenge:
      'Store managers relied on manual spreadsheets, resulting in frequent stockouts on high-margin items and costly overstock on seasonal inventory.',
    solution:
      'We engineered a BigQuery + dbt warehouse feeding Python time-series forecasting models and executive Tableau views for automated replenishment recommendations.',
    metrics: [
      { value: '28%', label: 'Inventory Cost Reduction' },
      { value: '400+', label: 'Connected Retail Stores' },
      { value: '19%', label: 'Gross Margin Improvement' },
    ],
    highlights: [
      {
        title: 'SKU-Level Demand Forecasting',
        detail: 'Seasonality, weather, and promotion-aware ML models predict regional demand with high precision.',
      },
      {
        title: 'Automated Reorder Triggers',
        detail: 'Daily warehouse pipelines generate supplier purchase recommendations before stockouts occur.',
      },
      {
        title: 'Unified Omnichannel Warehouse',
        detail: 'dbt transformations reconcile online orders, in-store POS, and returns in near real time.',
      },
      {
        title: 'Executive Margin Intelligence',
        detail: 'Interactive drill-downs highlight markdown efficiency and hidden cross-sell opportunities.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
        caption: 'Executive demand forecasting and store-level inventory telemetry',
      },
      {
        url: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=85&w=1200&auto=format&fit=crop',
        caption: 'Real-time store performance and SKU replenishment telemetry',
      },
    ],
  },
  {
    id: 8,
    slug: 'stria-design-system',
    title: 'Stria Design System',
    category: 'UI/UX',
    tech: ['Figma', 'React', 'CSS Variables', 'Zeroheight'],
    description:
      'An atomic design system built for a Fortune-500 enterprise, unifying 12 product teams under one visual language.',
    image: striaImg,
    result: '60% UI consistency improvement',
    year: '2025',
    client: 'Stria Enterprise',
    duration: '16 Weeks',
    role: 'Enterprise Design System & Governance',
    overview:
      'Stria needed to consolidate 12 legacy enterprise applications into a single coherent suite without halting ongoing feature roadmaps.',
    challenge:
      'Years of acquisitions left Stria with mismatched navigation patterns, duplicate form libraries, and inconsistent accessibility support.',
    solution:
      'We conducted a full UI audit and built an atomic React + CSS Variable design system documented in Zeroheight, empowering 12 distributed teams to ship unified interfaces.',
    metrics: [
      { value: '60%', label: 'UI Consistency Gain' },
      { value: '12', label: 'Product Teams Unified' },
      { value: '3.2×', label: 'Faster QA Sign-Off' },
    ],
    highlights: [
      {
        title: 'Enterprise Data-Grid Primitives',
        detail: 'High-density tables, keyboard navigation, and bulk-action patterns built for power users.',
      },
      {
        title: 'Themeable CSS Variables',
        detail: 'Multi-brand and high-contrast themes switch cleanly without bundle bloat.',
      },
      {
        title: 'Zeroheight Governance Portal',
        detail: 'Clear do/don’t guidelines, Figma embeds, and contribution workflows for designers and devs.',
      },
      {
        title: 'Automated Accessibility Testing',
        detail: 'CI-integrated axe checks guarantee keyboard and screen-reader compliance on every PR.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=85&w=1200&auto=format&fit=crop',
        caption: 'Atomic component architecture and multi-device design screens',
      },
      {
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
        caption: 'Color tokens, grid architecture, and cross-team design governance',
      },
    ],
  },
  {
    id: 9,
    slug: 'fleettrack-mobile',
    title: 'FleetTrack Mobile',
    category: 'Mobile',
    tech: ['Flutter', 'Google Maps SDK', 'Firebase'],
    description:
      'Real-time fleet management app for logistics operators with driver analytics, route optimization, and live alerts.',
    image: fleetTrackImg,
    result: '22% fuel cost savings',
    year: '2026',
    client: 'FleetTrack Logistics',
    duration: '12 Weeks',
    role: 'Mobile Engineering, Geolocation & Telemetry',
    overview:
      'FleetTrack equips dispatchers and commercial drivers with live GPS routing, idle-time diagnostics, and instant proof-of-delivery workflows.',
    challenge:
      'Dispatchers lacked real-time visibility into route deviations and fuel-wasting idle times, while drivers struggled with offline dead zones.',
    solution:
      'We engineered an offline-first Flutter app powered by Google Maps SDK and Firebase Realtime sync, optimizing multi-stop routes and coaching safer, fuel-efficient driving.',
    metrics: [
      { value: '22%', label: 'Fuel Cost Savings' },
      { value: '3,500+', label: 'Active Fleet Vehicles' },
      { value: '99.2%', label: 'On-Time Delivery Rate' },
    ],
    highlights: [
      {
        title: 'Dynamic Route Optimization',
        detail: 'Traffic-aware multi-stop sequencing reduces deadhead miles and late arrivals.',
      },
      {
        title: 'Offline-First Proof of Delivery',
        detail: 'Drivers capture signatures and photos in zero-signal zones with automatic background sync.',
      },
      {
        title: 'Driver Safety & Idle Scoring',
        detail: 'Real-time harsh-braking and idle alerts help operators cut fuel waste and insurance costs.',
      },
      {
        title: 'Live Dispatcher Command View',
        detail: 'Geofenced arrival alerts and ETA sharing keep enterprise clients informed automatically.',
      },
    ],
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
        caption: 'Connected logistics operations and real-time dispatch tracking',
      },
      {
        url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=85&w=1200&auto=format&fit=crop',
        caption: 'In-transit driver route interface and real-time fleet alerts',
      },
    ],
  },
];
