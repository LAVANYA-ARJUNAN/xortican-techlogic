export const technologyColumns = [
  {
    id: 'frontend-programming',
    title: 'Frontend & Programming',
    items: [
      { name: 'HTML5', slug: 'html5' },
      { name: 'CSS3', slug: 'css3' },
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'React.js', slug: 'react-js' },
      { name: 'Angular', slug: 'angular' },
      { name: 'Vue.js', slug: 'vue-js' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Java', slug: 'java' },
      { name: 'C#', slug: 'c-sharp' },
      { name: 'C++', slug: 'c-plus-plus' },
    ],
  },
  {
    id: 'backend-frameworks',
    title: 'Backend & Frameworks',
    items: [
      { name: 'Python', slug: 'python' },
      { name: 'PHP', slug: 'php' },
      { name: 'Node.js', slug: 'node-js' },
      { name: '.NET', slug: 'dot-net' },
      { name: 'Django', slug: 'django' },
      { name: 'Laravel', slug: 'laravel' },
      { name: 'Express.js', slug: 'express-js' },
      { name: 'Ruby', slug: 'ruby' },
      { name: 'Kotlin', slug: 'kotlin' },
      { name: 'Golang', slug: 'golang' },
    ],
  },
  {
    id: 'cloud-database-others',
    title: 'Cloud, Database & Others',
    items: [
      { name: 'MySQL', slug: 'mysql' },
      { name: 'MongoDB', slug: 'mongodb' },
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'AWS', slug: 'aws' },
      { name: 'Microsoft Azure', slug: 'microsoft-azure' },
      { name: 'Google Cloud', slug: 'google-cloud' },
      { name: 'Git', slug: 'git' },
      { name: 'GitHub', slug: 'github' },
      { name: 'Power BI', slug: 'power-bi' },
      { name: 'Machine Learning', slug: 'machine-learning' },
    ],
  },
];

export const technologiesBySlug = {
  html5: {
    slug: 'html5',
    name: 'HTML5',
    category: 'Frontend & Programming',
    overview:
      'HTML5 is the fifth and current major version of the HyperText Markup Language standard, providing semantic structure, native multimedia support, and modern browser APIs for the open web.',
    keyFeatures: [
      'Semantic structural elements such as header, nav, main, article, and section for cleaner document outlines.',
      'Native audio and video playback without third-party plugins.',
      'Canvas and SVG integration for 2D graphics, charts, and interactive visualizations.',
      'Built-in form validation attributes, localStorage, and offline Web Storage APIs.',
    ],
    applications:
      'Used as the structural foundation for marketing websites, progressive web apps (PWAs), accessible enterprise portals, email templates, and interactive browser-based tools.',
    whatWeBuild:
      'Semantic, WCAG-compliant web foundations, SEO-optimized landing pages, responsive web portals, and interactive HTML5 canvas dashboards.',
    benefits:
      'Improves search engine discoverability, guarantees cross-browser compatibility, strengthens screen-reader accessibility, and reduces reliance on heavy external plugins.',
    related: ['CSS3', 'JavaScript', 'React.js', 'TypeScript'],
  },
  css3: {
    slug: 'css3',
    name: 'CSS3',
    category: 'Frontend & Programming',
    overview:
      'CSS3 is the modern styling language of the web, enabling responsive layouts, design systems, fluid typography, and hardware-accelerated transitions across all screen sizes.',
    keyFeatures: [
      'CSS Grid and Flexbox for precise, multi-dimensional responsive page layouts.',
      'Custom properties (CSS variables) for consistent theming and design tokens.',
      'Media queries and container queries for adaptive mobile, tablet, and desktop rendering.',
      'Hardware-accelerated transforms, transitions, and keyframe animations.',
    ],
    applications:
      'Applied across every visual web interface, from minimalist corporate websites and SaaS dashboards to complex multi-brand component libraries.',
    whatWeBuild:
      'Pixel-accurate responsive interfaces, Tailwind-powered design systems, dark/light theme architectures, and smooth micro-interaction layers.',
    benefits:
      'Delivers consistent visual branding across devices, eliminates layout regressions, and keeps UI rendering fast without unnecessary JavaScript overhead.',
    related: ['HTML5', 'JavaScript', 'React.js', 'Vue.js'],
  },
  javascript: {
    slug: 'javascript',
    name: 'JavaScript',
    category: 'Frontend & Programming',
    overview:
      'JavaScript is the ubiquitous, event-driven programming language of the web that powers dynamic client-side interactivity as well as high-throughput server-side runtimes.',
    keyFeatures: [
      'Asynchronous programming with Promises, async/await, and non-blocking event loops.',
      'Rich ES6+ syntax including modules, destructuring, and arrow functions.',
      'Direct DOM manipulation and full access to modern Web APIs (Fetch, WebSockets, Workers).',
      'Massive ecosystem of npm packages spanning UI, testing, and backend tooling.',
    ],
    applications:
      'Powers interactive single-page applications, real-time collaborative tools, browser extensions, APIs, and full-stack web platforms.',
    whatWeBuild:
      'Dynamic web applications, real-time client dashboards, custom interactive widgets, and full-stack JavaScript platforms.',
    benefits:
      'Enables unified full-stack teams, rapid feature iteration, rich user interactivity, and broad compatibility across every modern browser and server runtime.',
    related: ['TypeScript', 'React.js', 'Node.js', 'Express.js'],
  },
  'react-js': {
    slug: 'react-js',
    name: 'React.js',
    category: 'Frontend & Programming',
    overview:
      'React.js is a declarative, component-based JavaScript library created by Meta for building fast, modular, and state-driven user interfaces.',
    keyFeatures: [
      'Reusable, composable UI components with unidirectional data flow.',
      'Virtual DOM reconciliation and concurrent rendering for responsive updates.',
      'Hooks architecture (useState, useEffect, custom hooks) for clean state and lifecycle logic.',
      'Seamless integration with React Router, Vite, Next.js, and modern state managers.',
    ],
    applications:
      'Widely adopted for SaaS platforms, enterprise admin consoles, e-commerce storefronts, fintech dashboards, and customer-facing web portals.',
    whatWeBuild:
      'High-performance single-page applications, modular design systems, interactive analytics portals, and enterprise web interfaces.',
    benefits:
      'Accelerates development through reusable components, simplifies long-term maintenance, and delivers snappy user experiences at scale.',
    related: ['TypeScript', 'JavaScript', 'Node.js', 'HTML5'],
  },
  angular: {
    slug: 'angular',
    name: 'Angular',
    category: 'Frontend & Programming',
    overview:
      'Angular is a full-featured, TypeScript-first web application framework maintained by Google, designed for building structured, enterprise-grade client applications.',
    keyFeatures: [
      'Built-in dependency injection, reactive forms, and powerful CLI tooling.',
      'RxJS reactive programming for complex asynchronous data streams.',
      'Strict TypeScript architecture with ahead-of-time (AOT) compilation.',
      'Comprehensive routing, HTTP client, and modular lazy-loading out of the box.',
    ],
    applications:
      'Preferred for large-scale enterprise ERPs, banking portals, healthcare systems, and multi-team long-term web applications.',
    whatWeBuild:
      'Complex enterprise web portals, role-based workflow systems, financial dashboards, and maintainable multi-module web apps.',
    benefits:
      'Enforces consistent architectural standards across large engineering teams, reduces third-party dependency sprawl, and scales reliably.',
    related: ['TypeScript', 'JavaScript', '.NET', 'Java'],
  },
  'vue-js': {
    slug: 'vue-js',
    name: 'Vue.js',
    category: 'Frontend & Programming',
    overview:
      'Vue.js is a progressive, approachable JavaScript framework for building reactive user interfaces and single-page applications with an intuitive template syntax.',
    keyFeatures: [
      'Fine-grained reactivity system with Single-File Components (.vue).',
      'Composition API for clean, reusable business logic across components.',
      'Lightweight runtime footprint with fast initial bundle sizes.',
      'Official ecosystem support with Vue Router and Pinia state management.',
    ],
    applications:
      'Ideal for interactive web apps, CMS-integrated frontends, Laravel full-stack applications, and rapid MVP launches.',
    whatWeBuild:
      'Lightweight SaaS interfaces, interactive customer portals, progressive enhancements, and full-stack Laravel + Vue applications.',
    benefits:
      'Offers a gentle learning curve, fast developer onboarding, high runtime performance, and flexible incremental adoption.',
    related: ['JavaScript', 'TypeScript', 'Laravel', 'CSS3'],
  },
  typescript: {
    slug: 'typescript',
    name: 'TypeScript',
    category: 'Frontend & Programming',
    overview:
      'TypeScript is a strongly typed superset of JavaScript that compiles to clean JavaScript, catching type mismatches and contract errors at build time.',
    keyFeatures: [
      'Static type checking, interfaces, generics, and discriminated unions.',
      'First-class IDE autocomplete, refactoring safety, and inline documentation.',
      'Seamless interoperability with existing JavaScript libraries and npm packages.',
      'Gradual adoption support with configurable strictness levels.',
    ],
    applications:
      'Used in production React, Angular, Vue, and Node.js codebases where reliability, team collaboration, and API contract safety are critical.',
    whatWeBuild:
      'Type-safe enterprise frontends, shared API contract libraries, scalable Node.js services, and maintainable multi-developer platforms.',
    benefits:
      'Prevents entire classes of runtime bugs before deployment, speeds up onboarding, and makes large codebases safe to refactor.',
    related: ['JavaScript', 'React.js', 'Angular', 'Node.js'],
  },
  java: {
    slug: 'java',
    name: 'Java',
    category: 'Frontend & Programming',
    overview:
      'Java is a battle-tested, object-oriented programming language running on the Java Virtual Machine (JVM), renowned for stability, security, and cross-platform portability.',
    keyFeatures: [
      'Platform-independent bytecode execution via the JVM with JIT optimization.',
      'Strong static typing, automatic memory management, and mature concurrency.',
      'Rich enterprise ecosystem including Spring Boot, Hibernate, and Maven/Gradle.',
      'Long-term backward compatibility and enterprise security tooling.',
    ],
    applications:
      'Backbone of enterprise banking systems, distributed microservices, Android backend services, and high-volume transaction engines.',
    whatWeBuild:
      'Enterprise backend services, distributed API platforms, high-throughput financial systems, and legacy Java modernization.',
    benefits:
      'Provides unmatched runtime stability, predictable performance under heavy load, and deep enterprise tooling support.',
    related: ['Kotlin', 'PostgreSQL', 'AWS', 'Angular'],
  },
  'c-sharp': {
    slug: 'c-sharp',
    name: 'C#',
    category: 'Frontend & Programming',
    overview:
      'C# is a modern, type-safe, object-oriented language developed by Microsoft that combines developer productivity with high performance across web, cloud, and desktop.',
    keyFeatures: [
      'LINQ (Language Integrated Query) for expressive, type-safe data querying.',
      'Native async/await concurrency, pattern matching, and record types.',
      'Deep integration with the cross-platform .NET ecosystem and Visual Studio.',
      'Strong memory safety and high-speed compilation.',
    ],
    applications:
      'Used for enterprise web APIs, cloud-native Azure microservices, internal business tools, and cross-platform desktop/mobile apps.',
    whatWeBuild:
      'Enterprise .NET web applications, secure corporate APIs, Azure cloud functions, and integrated business automation systems.',
    benefits:
      'Delivers clean, maintainable enterprise code, strong compile-time safety, and seamless integration with Microsoft cloud infrastructure.',
    related: ['.NET', 'Microsoft Azure', 'TypeScript', 'PostgreSQL'],
  },
  'c-plus-plus': {
    slug: 'c-plus-plus',
    name: 'C++',
    category: 'Frontend & Programming',
    overview:
      'C++ is a high-performance systems programming language offering deterministic memory control, zero-overhead abstractions, and direct hardware access.',
    keyFeatures: [
      'Manual and RAII-based deterministic memory management.',
      'Modern C++17/20 features including smart pointers, lambdas, and concepts.',
      'Near-metal execution speed for compute-intensive workloads.',
      'Cross-platform compilation for embedded, desktop, and server targets.',
    ],
    applications:
      'Used in real-time simulation engines, high-frequency data processing, embedded firmware, graphics pipelines, and performance-critical modules.',
    whatWeBuild:
      'Compute-intensive backend engines, real-time media/data processors, native system utilities, and performance-critical integrations.',
    benefits:
      'Maximizes hardware utilization, minimizes latency to microseconds, and powers workloads where managed runtimes are too slow.',
    related: ['Python', 'Golang', 'C#', 'Machine Learning'],
  },
  python: {
    slug: 'python',
    name: 'Python',
    category: 'Backend & Frameworks',
    overview:
      'Python is a versatile, high-level programming language celebrated for its clean readability and unmatched ecosystem in web backends, automation, and AI.',
    keyFeatures: [
      'Expressive, readable syntax that accelerates prototyping and delivery.',
      'Dominant ecosystem for AI/ML (PyTorch, scikit-learn, pandas, NumPy).',
      'Mature web frameworks including Django and FastAPI.',
      'Extensive standard library for scripting, ETL pipelines, and automation.',
    ],
    applications:
      'Powers web APIs, data engineering pipelines, machine learning models, automated testing suites, and enterprise workflow scripts.',
    whatWeBuild:
      'AI-powered web backends, Django platforms, automated data pipelines, REST APIs, and custom machine learning services.',
    benefits:
      'Shortens time-to-market, bridges backend engineering and data science seamlessly, and lowers maintenance overhead.',
    related: ['Django', 'Machine Learning', 'PostgreSQL', 'AWS'],
  },
  php: {
    slug: 'php',
    name: 'PHP',
    category: 'Backend & Frameworks',
    overview:
      'PHP is a widely deployed server-side scripting language purpose-built for the web, powering millions of dynamic websites, CMS platforms, and SaaS backends.',
    keyFeatures: [
      'Modern PHP 8+ JIT compilation, typed properties, and attributes.',
      'Native database connectivity and built-in web request handling.',
      'Rich framework and CMS ecosystem led by Laravel and WordPress.',
      'Cost-effective deployment across virtually every web hosting environment.',
    ],
    applications:
      'Used for e-commerce stores, content-driven web portals, custom business backends, and API-driven Laravel applications.',
    whatWeBuild:
      'Custom PHP web applications, Laravel SaaS platforms, e-commerce backends, and legacy PHP modernization.',
    benefits:
      'Offers rapid web development cycles, low infrastructure costs, and a mature, battle-tested ecosystem.',
    related: ['Laravel', 'MySQL', 'JavaScript', 'HTML5'],
  },
  'node-js': {
    slug: 'node-js',
    name: 'Node.js',
    category: 'Backend & Frameworks',
    overview:
      'Node.js is an asynchronous, event-driven JavaScript runtime built on Chrome’s V8 engine, engineered for scalable network applications and real-time APIs.',
    keyFeatures: [
      'Non-blocking I/O model ideal for high-concurrency connections.',
      'Shared JavaScript/TypeScript language across frontend and backend.',
      'Huge npm ecosystem for authentication, queues, and API tooling.',
      'Native support for WebSockets, streaming, and serverless functions.',
    ],
    applications:
      'Ideal for REST/GraphQL APIs, real-time chat and notification services, BFF (Backend for Frontend) layers, and microservices.',
    whatWeBuild:
      'High-throughput MERN backends, real-time collaboration APIs, serverless AWS Lambda services, and scalable SaaS platforms.',
    benefits:
      'Enables fast full-stack development, handles concurrent I/O efficiently, and scales horizontally with low memory overhead.',
    related: ['Express.js', 'React.js', 'MongoDB', 'TypeScript'],
  },
  'dot-net': {
    slug: 'dot-net',
    name: '.NET',
    category: 'Backend & Frameworks',
    overview:
      '.NET is Microsoft’s open-source, cross-platform developer platform for building high-performance web APIs, cloud microservices, and enterprise applications.',
    keyFeatures: [
      'ASP.NET Core for ultra-fast, cross-platform web APIs and MVC apps.',
      'Entity Framework Core for strongly typed ORM data access.',
      'Built-in dependency injection, configuration, and security middleware.',
      'Runs natively on Linux, Windows, Docker containers, and Azure.',
    ],
    applications:
      'Used in enterprise SaaS platforms, financial portals, healthcare integrations, and cloud-native corporate backends.',
    whatWeBuild:
      'Enterprise ASP.NET Core APIs, multi-tenant SaaS backends, Azure-hosted microservices, and modernized .NET platforms.',
    benefits:
      'Combines top-tier server throughput with enterprise-grade security, long-term Microsoft support, and clean architecture.',
    related: ['C#', 'Microsoft Azure', 'PostgreSQL', 'Angular'],
  },
  django: {
    slug: 'django',
    name: 'Django',
    category: 'Backend & Frameworks',
    overview:
      'Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design with a "batteries-included" philosophy.',
    keyFeatures: [
      'Built-in ORM, automatic admin interface, and database migrations.',
      'Robust out-of-the-box protection against CSRF, XSS, and SQL injection.',
      'Django REST Framework (DRF) for structured, documented web APIs.',
      'Built-in authentication, permissions, and session management.',
    ],
    applications:
      'Used for content platforms, fintech dashboards, data-heavy SaaS products, and AI-backed web applications.',
    whatWeBuild:
      'Secure Python web portals, RESTful SaaS backends, admin-heavy enterprise tools, and AI-integrated web platforms.',
    benefits:
      'Dramatically reduces boilerplate code, enforces strong security defaults, and scales cleanly from MVP to enterprise.',
    related: ['Python', 'PostgreSQL', 'React.js', 'AWS'],
  },
  laravel: {
    slug: 'laravel',
    name: 'Laravel',
    category: 'Backend & Frameworks',
    overview:
      'Laravel is an expressive, modern PHP web framework with elegant syntax and a comprehensive ecosystem for routing, queues, caching, and authentication.',
    keyFeatures: [
      'Eloquent ORM for clean, intuitive relational database interactions.',
      'Built-in job queues, task scheduling, and event broadcasting.',
      'Blade templating and seamless API integration with React or Vue.',
      'Artisan CLI, migrations, and automated testing utilities.',
    ],
    applications:
      'Powers custom SaaS products, e-commerce platforms, booking systems, and B2B web portals.',
    whatWeBuild:
      'Full-featured Laravel web applications, multi-tenant SaaS backends, custom CRM systems, and API-first portals.',
    benefits:
      'Accelerates backend delivery with clean conventions, built-in security, and rich first-party tooling.',
    related: ['PHP', 'MySQL', 'Vue.js', 'React.js'],
  },
  'express-js': {
    slug: 'express-js',
    name: 'Express.js',
    category: 'Backend & Frameworks',
    overview:
      'Express.js is a minimal, flexible Node.js web application framework providing a robust set of features for building APIs and web services.',
    keyFeatures: [
      'Composable middleware pipeline for auth, logging, and validation.',
      'Clean, unopinionated routing for RESTful APIs and microservices.',
      'Lightweight core with seamless integration into any database or ORM.',
      'Vast compatibility with community security and performance plugins.',
    ],
    applications:
      'Core backend layer in MERN/MEAN stacks, API gateways, webhook handlers, and lightweight microservices.',
    whatWeBuild:
      'RESTful API backends, MERN stack server layers, microservice endpoints, and custom middleware integrations.',
    benefits:
      'Keeps backend architecture lean and transparent, enabling rapid API creation with minimal boilerplate.',
    related: ['Node.js', 'MongoDB', 'React.js', 'JavaScript'],
  },
  ruby: {
    slug: 'ruby',
    name: 'Ruby',
    category: 'Backend & Frameworks',
    overview:
      'Ruby is a dynamic, object-oriented programming language designed around developer happiness, clean syntax, and expressive productivity.',
    keyFeatures: [
      'Human-readable syntax that minimizes ceremonial boilerplate.',
      'Convention-over-configuration web development via Ruby on Rails.',
      'Rich gem ecosystem for payments, authentication, and background jobs.',
      'Strong culture of automated testing with RSpec and Minitest.',
    ],
    applications:
      'Used for fast-moving SaaS products, e-commerce marketplaces, internal business tools, and API backends.',
    whatWeBuild:
      'Rapidly launched SaaS platforms, marketplace backends, custom API services, and legacy Ruby application upgrades.',
    benefits:
      'Enables small teams to ship complex features quickly while keeping codebases expressive and maintainable.',
    related: ['PostgreSQL', 'JavaScript', 'React.js', 'AWS'],
  },
  kotlin: {
    slug: 'kotlin',
    name: 'Kotlin',
    category: 'Backend & Frameworks',
    overview:
      'Kotlin is a modern, concise, statically typed language from JetBrains that runs on the JVM and serves as Google’s preferred language for Android development.',
    keyFeatures: [
      'Null safety built directly into the type system to eliminate NullPointerExceptions.',
      'Coroutines for clean, lightweight asynchronous and concurrent programming.',
      '100% bidirectional interoperability with existing Java libraries.',
      'Multiplatform capabilities for sharing business logic across Android and iOS.',
    ],
    applications:
      'Primary language for modern native Android apps, Ktor/Spring Boot backend services, and cross-platform mobile cores.',
    whatWeBuild:
      'Native Android mobile applications, Kotlin Multiplatform shared modules, and modern JVM backend services.',
    benefits:
      'Cuts boilerplate compared to Java, prevents common runtime crashes, and delivers crisp native mobile performance.',
    related: ['Java', 'PostgreSQL', 'Google Cloud', 'React.js'],
  },
  golang: {
    slug: 'golang',
    name: 'Golang',
    category: 'Backend & Frameworks',
    overview:
      'Go (Golang) is a statically typed, compiled language created at Google, purpose-built for simple, reliable, and highly concurrent cloud infrastructure and backend services.',
    keyFeatures: [
      'Lightweight goroutines and channels for massive concurrency.',
      'Fast compilation to single, dependency-free static binaries.',
      'Minimalist syntax with built-in formatting, testing, and profiling tools.',
      'Low memory footprint ideal for containerized microservices.',
    ],
    applications:
      'Powers cloud-native microservices, high-throughput APIs, CLI tools, distributed systems, and DevOps automation.',
    whatWeBuild:
      'High-concurrency backend microservices, real-time data ingestion APIs, cloud-native tools, and scalable gateway services.',
    benefits:
      'Delivers near-C runtime performance with fast development speed, tiny Docker images, and effortless concurrency.',
    related: ['AWS', 'Google Cloud', 'PostgreSQL', 'Node.js'],
  },
  mysql: {
    slug: 'mysql',
    name: 'MySQL',
    category: 'Cloud, Database & Others',
    overview:
      'MySQL is one of the world’s most trusted open-source relational database management systems, known for reliability, ACID compliance, and web-scale performance.',
    keyFeatures: [
      'ACID-compliant InnoDB storage engine with row-level locking.',
      'Structured SQL querying, indexing, and foreign-key integrity.',
      'Read replicas and clustering for high-availability scaling.',
      'Universal compatibility across PHP, Node.js, Python, and Java.',
    ],
    applications:
      'Backbone for e-commerce platforms, CMS databases, SaaS transactional data, and enterprise reporting systems.',
    whatWeBuild:
      'Normalized relational schemas, high-availability e-commerce databases, Laravel/PHP data layers, and query-optimized backends.',
    benefits:
      'Provides proven data integrity, predictable performance, low operational cost, and broad cloud managed-service support.',
    related: ['PHP', 'Laravel', 'PostgreSQL', 'AWS'],
  },
  mongodb: {
    slug: 'mongodb',
    name: 'MongoDB',
    category: 'Cloud, Database & Others',
    overview:
      'MongoDB is a leading document-oriented NoSQL database that stores data in flexible, JSON-like BSON documents for rapid, schema-evolving application development.',
    keyFeatures: [
      'Flexible document model that maps naturally to application objects.',
      'Powerful aggregation pipeline for real-time analytics and transformations.',
      'Built-in horizontal scaling via sharding and replica-set high availability.',
      'Full-text search, geospatial indexing, and MongoDB Atlas cloud support.',
    ],
    applications:
      'Ideal for real-time analytics, content catalogs, IoT telemetry, user profiles, and fast-evolving MERN stack applications.',
    whatWeBuild:
      'MERN stack data architectures, high-volume event stores, flexible product catalogs, and cloud-hosted Atlas deployments.',
    benefits:
      'Accelerates schema iteration, handles unstructured or polymorphic data effortlessly, and scales horizontally across clusters.',
    related: ['Node.js', 'Express.js', 'React.js', 'AWS'],
  },
  postgresql: {
    slug: 'postgresql',
    name: 'PostgreSQL',
    category: 'Cloud, Database & Others',
    overview:
      'PostgreSQL is an advanced, open-source object-relational database system recognized for strict SQL standards compliance, extensibility, and rock-solid reliability.',
    keyFeatures: [
      'Full ACID compliance with MVCC (Multi-Version Concurrency Control).',
      'Native JSONB support combining relational integrity with document flexibility.',
      'Rich indexing (B-tree, GIN, GiST) and extensions like PostGIS and pgvector.',
      'Partitioning, full-text search, and robust transactional guarantees.',
    ],
    applications:
      'Preferred for financial ledgers, SaaS multi-tenant backends, geospatial apps, AI vector search, and enterprise data warehouses.',
    whatWeBuild:
      'Mission-critical SaaS databases, high-integrity financial data layers, vector-enabled AI backends, and optimized analytical schemas.',
    benefits:
      'Unites relational rigor with modern JSON/AI capabilities, eliminating the need for multiple separate database engines.',
    related: ['Django', 'Python', 'Node.js', 'AWS'],
  },
  aws: {
    slug: 'aws',
    name: 'AWS',
    category: 'Cloud, Database & Others',
    overview:
      'Amazon Web Services (AWS) is the world’s most comprehensive cloud platform, offering over 200 services for compute, storage, databases, networking, and AI.',
    keyFeatures: [
      'Elastic compute with EC2, ECS/EKS containers, and serverless AWS Lambda.',
      'Managed databases (RDS, DynamoDB) and durable object storage (S3).',
      'Global CDN distribution via CloudFront and fine-grained IAM security.',
      'Infrastructure-as-Code automation with CloudFormation and Terraform.',
    ],
    applications:
      'Hosts enterprise SaaS platforms, high-traffic e-commerce sites, serverless APIs, data lakes, and global microservices.',
    whatWeBuild:
      'Auto-scaling cloud architectures, serverless API backends, secure VPC deployments, and CI/CD-automated AWS environments.',
    benefits:
      'Provides global low-latency reach, pay-as-you-go elasticity, enterprise compliance certifications, and high availability.',
    related: ['Node.js', 'PostgreSQL', 'Golang', 'Microsoft Azure'],
  },
  'microsoft-azure': {
    slug: 'microsoft-azure',
    name: 'Microsoft Azure',
    category: 'Cloud, Database & Others',
    overview:
      'Microsoft Azure is an enterprise-grade cloud computing platform offering integrated IaaS, PaaS, hybrid cloud, and AI services tightly connected to Microsoft ecosystems.',
    keyFeatures: [
      'Azure App Service, AKS (Kubernetes), and serverless Azure Functions.',
      'Seamless identity integration with Microsoft Entra ID (Active Directory).',
      'Managed data services including Azure SQL, Cosmos DB, and Synapse.',
      'Enterprise DevOps pipelines and hybrid on-premise connectivity.',
    ],
    applications:
      'Widely adopted by enterprises running .NET/C# workloads, corporate intranets, Power BI analytics, and hybrid cloud systems.',
    whatWeBuild:
      'Enterprise .NET cloud deployments, Entra-secured corporate portals, Azure Functions microservices, and Power BI data pipelines.',
    benefits:
      'Streamlines enterprise identity and compliance, integrates natively with Microsoft 365 and .NET, and supports hybrid cloud strategies.',
    related: ['.NET', 'C#', 'Power BI', 'AWS'],
  },
  'google-cloud': {
    slug: 'google-cloud',
    name: 'Google Cloud',
    category: 'Cloud, Database & Others',
    overview:
      'Google Cloud Platform (GCP) is a high-performance cloud suite powered by Google’s global fiber network, excelling in Kubernetes, big data analytics, and AI.',
    keyFeatures: [
      'Industry-leading Google Kubernetes Engine (GKE) and serverless Cloud Run.',
      'BigQuery for petabyte-scale serverless data warehousing and SQL analytics.',
      'Vertex AI for training, tuning, and deploying machine learning models.',
      'Global load balancing and low-latency private fiber networking.',
    ],
    applications:
      'Ideal for containerized microservices, real-time data analytics, AI/ML platforms, and mobile/web backends.',
    whatWeBuild:
      'Containerized Cloud Run & GKE architectures, BigQuery analytics pipelines, and AI-enabled cloud applications.',
    benefits:
      'Offers best-in-class container orchestration, fast serverless data warehousing, and sustainable, carbon-intelligent infrastructure.',
    related: ['Golang', 'Machine Learning', 'Kotlin', 'AWS'],
  },
  git: {
    slug: 'git',
    name: 'Git',
    category: 'Cloud, Database & Others',
    overview:
      'Git is the industry-standard distributed version control system that tracks every code change with cryptographic integrity and enables parallel team workflows.',
    keyFeatures: [
      'Lightweight local branching and merging for isolated feature development.',
      'Complete distributed repository history for offline commits and auditing.',
      'Atomic commits, bisect debugging, and clean rebase workflows.',
      'Hooks for pre-commit linting, formatting, and automated checks.',
    ],
    applications:
      'Used across every software engineering team to manage source code, configuration-as-code, and release versioning.',
    whatWeBuild:
      'Structured branching strategies (GitFlow, trunk-based), automated pre-commit quality gates, and auditable release histories.',
    benefits:
      'Eliminates code overwrite conflicts, enables safe parallel development, and provides instant rollback capability.',
    related: ['GitHub', 'Node.js', 'React.js', 'TypeScript'],
  },
  github: {
    slug: 'github',
    name: 'GitHub',
    category: 'Cloud, Database & Others',
    overview:
      'GitHub is the leading cloud platform for Git repository hosting, collaborative code reviews, issue tracking, and automated CI/CD workflows.',
    keyFeatures: [
      'Pull Requests with inline code reviews, status checks, and branch protection.',
      'GitHub Actions for automated testing, linting, and cloud deployments.',
      'Dependabot and secret scanning for proactive supply-chain security.',
      'Project boards and issue tracking tied directly to commits and PRs.',
    ],
    applications:
      'Central engineering hub for collaborative development, automated CI/CD pipelines, and open-source or private enterprise repositories.',
    whatWeBuild:
      'Automated GitHub Actions CI/CD pipelines, protected multi-environment release workflows, and secure team repositories.',
    benefits:
      'Improves code quality through structured peer review, automates repetitive deployment tasks, and strengthens repository security.',
    related: ['Git', 'AWS', 'Microsoft Azure', 'TypeScript'],
  },
  'power-bi': {
    slug: 'power-bi',
    name: 'Power BI',
    category: 'Cloud, Database & Others',
    overview:
      'Microsoft Power BI is a business intelligence and interactive data visualization platform that transforms raw multi-source data into executive dashboards and reports.',
    keyFeatures: [
      'Connectors for SQL Server, PostgreSQL, Azure, Excel, and REST APIs.',
      'Power Query (M) data transformation and DAX analytical modeling.',
      'Interactive drill-down charts, KPI scorecards, and embedded reports.',
      'Row-level security (RLS) and scheduled cloud dataset refreshes.',
    ],
    applications:
      'Used by leadership, finance, operations, and sales teams to monitor real-time KPIs, revenue trends, and operational bottlenecks.',
    whatWeBuild:
      'Executive BI dashboards, automated ETL reporting pipelines, embedded SaaS analytics, and custom DAX data models.',
    benefits:
      'Empowers non-technical stakeholders with self-service analytics, unifies siloed data sources, and accelerates data-driven decisions.',
    related: ['Microsoft Azure', 'PostgreSQL', 'MySQL', 'Machine Learning'],
  },
  'machine-learning': {
    slug: 'machine-learning',
    name: 'Machine Learning',
    category: 'Cloud, Database & Others',
    overview:
      'Machine Learning enables software systems to learn patterns from historical data, make accurate predictions, and automate complex decision-making without explicit rules.',
    keyFeatures: [
      'Supervised, unsupervised, and deep learning modeling pipelines.',
      'Natural language processing (NLP), forecasting, and recommendation engines.',
      'Model evaluation, feature engineering, and MLOps deployment monitoring.',
      'API-first inference integration into web and mobile applications.',
    ],
    applications:
      'Applied in demand forecasting, fraud detection, customer churn prediction, intelligent search, and workflow automation.',
    whatWeBuild:
      'Custom predictive models, intelligent recommendation engines, automated document processing, and production ML inference APIs.',
    benefits:
      'Unlocks predictive insights from enterprise data, automates repetitive cognitive tasks, and creates durable competitive advantages.',
    related: ['Python', 'Google Cloud', 'Power BI', 'PostgreSQL'],
  },
};

export const slugByTechName = Object.values(technologiesBySlug).reduce((acc, tech) => {
  acc[tech.name] = tech.slug;
  return acc;
}, {});
