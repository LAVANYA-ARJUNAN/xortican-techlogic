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
      { name: 'C', slug: 'c' },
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
      { name: 'ASP.NET Core', slug: 'asp-net-core' },
      { name: 'Django', slug: 'django' },
      { name: 'Laravel', slug: 'laravel' },
      { name: 'Express.js', slug: 'express-js' },
      { name: 'Spring Boot', slug: 'spring-boot' },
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
  c: {
    slug: 'c',
    name: 'C',
    category: 'Frontend & Programming',
    overview:
      'C is a foundational procedural systems programming language providing direct memory access, minimal runtime overhead, and deterministic execution across hardware architectures.',
    keyFeatures: [
      'Low-level memory manipulation via pointers with predictable resource usage.',
      'Minimal runtime footprint ideal for embedded and OS-level software.',
      'Portable ANSI/ISO standard supported across virtually every processor.',
      'Seamless interoperability with C++, Python, and native system libraries.',
    ],
    applications:
      'Used in embedded firmware, IoT device controllers, high-speed networking utilities, and foundational system libraries.',
    whatWeBuild:
      'Performance-critical system modules, embedded device firmware, native hardware drivers, and low-latency network utilities.',
    benefits:
      'Delivers maximum execution efficiency, tight hardware control, and rock-solid stability in resource-constrained environments.',
    related: ['C++', 'Golang', 'Python', 'Git'],
  },
  'spring-boot': {
    slug: 'spring-boot',
    name: 'Spring Boot',
    category: 'Backend & Frameworks',
    overview:
      'Spring Boot is an opinionated, production-ready Java framework that simplifies building stand-alone, enterprise-grade microservices and RESTful APIs.',
    keyFeatures: [
      'Auto-configuration and embedded Tomcat/Netty servers for rapid startup.',
      'Seamless integration with Spring Data JPA, Spring Security, and OAuth2.',
      'Built-in observability, health checks, and metrics via Spring Actuator.',
      'Cloud-native microservice support with Spring Cloud.',
    ],
    applications:
      'Widely used in enterprise banking backends, distributed microservices, high-volume e-commerce APIs, and corporate SaaS platforms.',
    whatWeBuild:
      'Enterprise Java microservices, OAuth2-secured REST APIs, distributed event-driven backends, and modernized Spring platforms.',
    benefits:
      'Accelerates Java backend delivery, enforces enterprise security standards, and scales reliably under heavy concurrent loads.',
    related: ['Java', 'PostgreSQL', 'AWS', 'Angular'],
  },
  'asp-net-core': {
    slug: 'asp-net-core',
    name: 'ASP.NET Core',
    category: 'Backend & Frameworks',
    overview:
      'ASP.NET Core is Microsoft’s high-performance, cross-platform, open-source framework for building modern cloud-enabled web applications, APIs, and microservices.',
    keyFeatures: [
      'Unified MVC and Web API programming model with built-in dependency injection.',
      'Kestrel web server delivering industry-leading request throughput.',
      'Cross-platform deployment on Linux, Windows, Docker, and Azure.',
      'Tight integration with Entity Framework Core and SignalR real-time hubs.',
    ],
    applications:
      'Powering enterprise SaaS APIs, financial portals, real-time dashboards, and cloud-native corporate web platforms.',
    whatWeBuild:
      'High-throughput REST and gRPC APIs, secure enterprise web portals, real-time SignalR applications, and Azure microservices.',
    benefits:
      'Combines exceptional server performance with strong type safety, built-in security middleware, and long-term enterprise support.',
    related: ['.NET', 'C#', 'Microsoft Azure', 'PostgreSQL'],
  },
  'next-js': {
    slug: 'next-js',
    name: 'Next.js',
    category: 'Frontend Technologies',
    overview:
      'Next.js is a production-ready React framework offering hybrid static and server-side rendering, App Router architecture, and built-in performance optimization.',
    keyFeatures: [
      'Server-side rendering (SSR), static site generation (SSG), and incremental static regeneration.',
      'File-system based routing with React Server Components and streaming.',
      'Automatic image, font, and script optimization out of the box.',
      'Built-in API routes and edge middleware for full-stack capabilities.',
    ],
    applications:
      'Used for SEO-critical marketing platforms, e-commerce storefronts, SaaS web apps, and enterprise portals.',
    whatWeBuild:
      'High-ranking SEO web platforms, fast e-commerce storefronts, and full-stack React applications.',
    benefits:
      'Boosts Core Web Vitals, improves organic search visibility, and simplifies full-stack React deployment.',
    related: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
  },
  bootstrap: {
    slug: 'bootstrap',
    name: 'Bootstrap',
    category: 'Frontend Technologies',
    overview:
      'Bootstrap is a widely adopted front-end CSS framework providing a responsive 12-column grid system, pre-built UI components, and utility classes.',
    keyFeatures: [
      'Mobile-first responsive grid system with consistent breakpoints.',
      'Comprehensive library of accessible modals, navbars, forms, and tables.',
      'Sass variable customization for rapid brand theming.',
      'Cross-browser compatibility with minimal configuration.',
    ],
    applications:
      'Ideal for enterprise admin dashboards, internal business portals, and rapid UI prototyping.',
    whatWeBuild:
      'Responsive corporate portals, admin consoles, and structured multi-form web applications.',
    benefits:
      'Accelerates UI delivery with battle-tested components and predictable responsive behavior.',
    related: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
  },
  'tailwind-css': {
    slug: 'tailwind-css',
    name: 'Tailwind CSS',
    category: 'Frontend Technologies',
    overview:
      'Tailwind CSS is a utility-first CSS framework for rapidly building custom, modern user interfaces without leaving your markup.',
    keyFeatures: [
      'Composable utility classes for spacing, typography, color, and layout.',
      'Zero-runtime CSS generation that purges unused styles for tiny production bundles.',
      'Built-in responsive modifiers, dark mode, and state variants.',
      'Custom design token configuration via theme variables.',
    ],
    applications:
      'Used in modern React, Vue, and Next.js applications requiring bespoke design systems and fast iteration.',
    whatWeBuild:
      'Custom SaaS interfaces, responsive marketing websites, and scalable component design systems.',
    benefits:
      'Eliminates CSS bloat, speeds up UI implementation, and enforces visual consistency across teams.',
    related: ['CSS3', 'React.js', 'Next.js', 'TypeScript'],
  },
  swift: {
    slug: 'swift',
    name: 'Swift',
    category: 'Programming Languages',
    overview:
      'Swift is Apple’s modern, type-safe, compiled programming language designed for building fast, reliable applications across iOS, macOS, watchOS, and server-side platforms.',
    keyFeatures: [
      'Strong type safety, optionals, and automatic reference counting (ARC).',
      'SwiftUI declarative UI framework and structured concurrency (async/await).',
      'Near-C performance with clean, expressive syntax.',
      'Native interoperability with Apple frameworks and Objective-C.',
    ],
    applications:
      'Primary language for native iOS/iPadOS mobile apps, macOS utilities, and Apple ecosystem integrations.',
    whatWeBuild:
      'Native iOS mobile applications, consumer fintech apps, and enterprise iPad field-service tools.',
    benefits:
      'Delivers fluid 60/120fps native performance, strong crash resistance, and seamless Apple App Store compliance.',
    related: ['Kotlin', 'React Native', 'Flutter', 'Firebase'],
  },
  go: {
    slug: 'go',
    name: 'Go',
    category: 'Programming Languages',
    overview:
      'Go (Golang) is a statically typed, compiled language created at Google, purpose-built for simple, reliable, and highly concurrent cloud infrastructure and backend services.',
    keyFeatures: [
      'Lightweight goroutines and channels for massive concurrency.',
      'Fast compilation to single, dependency-free static binaries.',
      'Minimalist syntax with built-in formatting, testing, and profiling.',
      'Low memory footprint ideal for containerized microservices.',
    ],
    applications:
      'Powers cloud-native microservices, high-throughput APIs, CLI tools, distributed systems, and DevOps automation.',
    whatWeBuild:
      'High-concurrency backend microservices, real-time data ingestion APIs, and scalable gateway services.',
    benefits:
      'Delivers near-C runtime performance with fast development speed, tiny Docker images, and effortless concurrency.',
    related: ['Docker', 'Kubernetes', 'AWS', 'PostgreSQL'],
  },
  rust: {
    slug: 'rust',
    name: 'Rust',
    category: 'Programming Languages',
    overview:
      'Rust is a modern systems programming language focused on memory safety, fearless concurrency, and C-level execution speed without a garbage collector.',
    keyFeatures: [
      'Compile-time ownership and borrow checker eliminating memory leaks and data races.',
      'Zero-cost abstractions with predictable, deterministic performance.',
      'First-class WebAssembly (Wasm) compilation target.',
      'Cargo package manager and built-in unit/benchmark testing.',
    ],
    applications:
      'Used in high-throughput network services, WebAssembly modules, CLI tooling, and security-critical backends.',
    whatWeBuild:
      'Ultra-low-latency backend engines, WebAssembly browser compute modules, and secure system utilities.',
    benefits:
      'Combines hardware-level speed with compile-time memory safety, drastically reducing production crashes.',
    related: ['C++', 'Go', 'Docker', 'Linux'],
  },
  flask: {
    slug: 'flask',
    name: 'Flask',
    category: 'Backend Technologies',
    overview:
      'Flask is a lightweight, extensible Python micro-framework for building clean REST APIs, microservices, and custom web backends without rigid boilerplate.',
    keyFeatures: [
      'Minimalist core with modular extensions for auth, ORM, and validation.',
      'Jinja2 templating and Werkzeug WSGI routing.',
      'Easy integration with Python AI/ML libraries like TensorFlow and PyTorch.',
      'Simple blueprint architecture for organizing growing APIs.',
    ],
    applications:
      'Ideal for ML model inference APIs, lightweight microservices, and rapid backend prototypes.',
    whatWeBuild:
      'Python microservices, AI model serving endpoints, and custom internal APIs.',
    benefits:
      'Keeps services lean and flexible while leveraging the full power of Python’s data and AI ecosystem.',
    related: ['Python', 'FastAPI', 'Django', 'PostgreSQL'],
  },
  fastapi: {
    slug: 'fastapi',
    name: 'FastAPI',
    category: 'Backend Technologies',
    overview:
      'FastAPI is a modern, high-performance Python web framework for building APIs based on standard Python type hints, OpenAPI, and async ASGI execution.',
    keyFeatures: [
      'Automatic interactive OpenAPI (Swagger) and ReDoc documentation.',
      'Pydantic data validation and serialization via Python type hints.',
      'Asynchronous request handling comparable to Node.js and Go in throughput.',
      'Built-in dependency injection and OAuth2/JWT security utilities.',
    ],
    applications:
      'Preferred for high-speed Python microservices, AI/LLM orchestration backends, and real-time data APIs.',
    whatWeBuild:
      'Async Python APIs, AI/ML inference gateways, and high-throughput microservice backends.',
    benefits:
      'Cuts API boilerplate, prevents schema bugs automatically, and delivers top-tier Python server performance.',
    related: ['Python', 'Flask', 'Machine Learning', 'Docker'],
  },
  jquery: {
    slug: 'jquery',
    name: 'jQuery',
    category: 'Frameworks & Libraries',
    overview:
      'jQuery is a fast, concise JavaScript library that simplifies HTML DOM traversal, event handling, AJAX requests, and cross-browser compatibility.',
    keyFeatures: [
      'Concise selector syntax for DOM manipulation and event binding.',
      'Cross-browser AJAX and animation utilities.',
      'Extensive ecosystem of legacy UI plugins and widgets.',
      'Lightweight drop-in integration for server-rendered pages.',
    ],
    applications:
      'Used in maintaining and enhancing legacy enterprise portals, WordPress themes, and multi-page web apps.',
    whatWeBuild:
      'Legacy web application maintenance, progressive enhancements, and migration paths to React.js.',
    benefits:
      'Ensures reliable support for existing enterprise web assets and smooth incremental modernization.',
    related: ['JavaScript', 'Bootstrap', 'HTML5', 'PHP'],
  },
  redux: {
    slug: 'redux',
    name: 'Redux',
    category: 'Frameworks & Libraries',
    overview:
      'Redux is a predictable state container for JavaScript applications, enabling centralized, debuggable state management across complex UIs.',
    keyFeatures: [
      'Single source of truth store with immutable state updates.',
      'Redux Toolkit (RTK) and RTK Query for clean slices and API caching.',
      'Time-travel debugging and deterministic state replay via DevTools.',
      'Middleware support for async side effects and logging.',
    ],
    applications:
      'Used in complex React dashboards, collaborative editors, e-commerce carts, and multi-step enterprise workflows.',
    whatWeBuild:
      'Large-scale React.js applications with complex client state, caching, and optimistic UI updates.',
    benefits:
      'Makes application state predictable, simplifies debugging, and scales cleanly across large frontend teams.',
    related: ['React.js', 'TypeScript', 'JavaScript', 'Next.js'],
  },
  'material-ui': {
    slug: 'material-ui',
    name: 'Material UI',
    category: 'Frameworks & Libraries',
    overview:
      'Material UI (MUI) is a comprehensive React component library implementing Google’s Material Design with accessible, customizable UI primitives.',
    keyFeatures: [
      'Production-ready data grids, dialogs, drawers, and form controls.',
      'Powerful theme provider for custom brand palettes and typography.',
      'Built-in WCAG accessibility and keyboard navigation support.',
      'TypeScript-first component APIs.',
    ],
    applications:
      'Widely used in B2B SaaS platforms, enterprise admin panels, and internal operations dashboards.',
    whatWeBuild:
      'Accessible enterprise React dashboards, data-heavy admin portals, and themed SaaS interfaces.',
    benefits:
      'Dramatically speeds up React UI delivery while ensuring accessibility and visual polish.',
    related: ['React.js', 'TypeScript', 'Redux', 'CSS3'],
  },
  flutter: {
    slug: 'flutter',
    name: 'Flutter',
    category: 'Frameworks & Libraries',
    overview:
      'Flutter is Google’s open-source UI toolkit for building natively compiled mobile, web, and desktop applications from a single Dart codebase.',
    keyFeatures: [
      'Single codebase targeting iOS, Android, web, and desktop.',
      'Skia/Impeller rendering engine for smooth 60/120fps custom UI.',
      'Hot reload for rapid UI iteration and widget composition.',
      'Rich library of Material and Cupertino widgets.',
    ],
    applications:
      'Ideal for cross-platform consumer mobile apps, startup MVPs, and unified iOS/Android enterprise apps.',
    whatWeBuild:
      'Cross-platform iOS and Android applications with custom animations and native device integrations.',
    benefits:
      'Reduces mobile development cost and time-to-market while maintaining near-native performance.',
    related: ['React Native', 'Firebase', 'Kotlin', 'Swift'],
  },
  'react-native': {
    slug: 'react-native',
    name: 'React Native',
    category: 'Frameworks & Libraries',
    overview:
      'React Native is Meta’s framework for building native iOS and Android mobile applications using React.js and JavaScript/TypeScript.',
    keyFeatures: [
      'Renders genuine native platform UI components on iOS and Android.',
      'Shared React knowledge and business logic across web and mobile teams.',
      'Fast Refresh and OTA update workflows with Expo.',
      'Native module bridging for camera, GPS, biometrics, and push notifications.',
    ],
    applications:
      'Used for cross-platform mobile apps, fintech wallets, e-commerce apps, and companion mobile clients.',
    whatWeBuild:
      'Cross-platform iOS and Android mobile apps backed by Node.js, Firebase, or cloud APIs.',
    benefits:
      'Lets web-savvy React teams ship native mobile apps faster with shared TypeScript codebases.',
    related: ['React.js', 'TypeScript', 'Flutter', 'Firebase'],
  },
  'microsoft-sql-server': {
    slug: 'microsoft-sql-server',
    name: 'Microsoft SQL Server',
    category: 'Database Technologies',
    overview:
      'Microsoft SQL Server is an enterprise-grade relational database management system offering high availability, T-SQL analytics, and deep .NET/Azure integration.',
    keyFeatures: [
      'ACID-compliant transactional engine with Always On availability groups.',
      'Advanced T-SQL stored procedures, indexing, and columnstore analytics.',
      'Built-in encryption (TDE), row-level security, and auditing.',
      'Seamless connectivity with .NET, C#, Power BI, and Azure SQL.',
    ],
    applications:
      'Used in enterprise ERPs, financial systems, healthcare records, and Microsoft-stack corporate backends.',
    whatWeBuild:
      'Enterprise .NET data layers, high-availability corporate databases, and Power BI reporting backends.',
    benefits:
      'Provides enterprise security, mature tooling, and native integration across the Microsoft ecosystem.',
    related: ['.NET', 'C#', 'Microsoft Azure', 'Power BI'],
  },
  'oracle-database': {
    slug: 'oracle-database',
    name: 'Oracle Database',
    category: 'Database Technologies',
    overview:
      'Oracle Database is a multi-model enterprise RDBMS engineered for mission-critical, high-volume OLTP transactions and large-scale data warehousing.',
    keyFeatures: [
      'Real Application Clusters (RAC) for continuous high availability.',
      'PL/SQL procedural engine, partitioning, and in-memory column store.',
      'Enterprise-grade security, auditing, and disaster recovery (Data Guard).',
      'Support for relational, JSON, spatial, and graph workloads.',
    ],
    applications:
      'Backbone of global banking, telecommunications, supply chain, and large enterprise ERP systems.',
    whatWeBuild:
      'High-volume transactional databases, PL/SQL data pipelines, and enterprise Java/Oracle integrations.',
    benefits:
      'Delivers extreme reliability, vertical and horizontal scalability, and strict compliance for mission-critical data.',
    related: ['Java', 'Spring Boot', 'PostgreSQL', 'Linux'],
  },
  redis: {
    slug: 'redis',
    name: 'Redis',
    category: 'Database Technologies',
    overview:
      'Redis is an ultra-fast, in-memory key-value data store used for caching, session management, real-time leaderboards, and message brokering.',
    keyFeatures: [
      'Sub-millisecond read/write latency from in-memory storage.',
      'Rich data structures: strings, hashes, lists, sets, sorted sets, and streams.',
      'Pub/Sub messaging and distributed rate limiting.',
      'Persistence snapshots and Redis Cluster high availability.',
    ],
    applications:
      'Applied for API response caching, user session stores, job queues, and real-time analytics counters.',
    whatWeBuild:
      'High-speed caching layers, real-time notification brokers, and distributed session stores.',
    benefits:
      'Drastically reduces primary database load and speeds up API response times to sub-millisecond levels.',
    related: ['Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  firebase: {
    slug: 'firebase',
    name: 'Firebase',
    category: 'Database Technologies',
    overview:
      'Firebase is Google’s application development platform providing real-time NoSQL databases (Firestore), authentication, cloud functions, and push notifications.',
    keyFeatures: [
      'Cloud Firestore with real-time listeners and offline synchronization.',
      'Turnkey Firebase Authentication (OAuth, email, phone, SSO).',
      'Serverless Cloud Functions and Cloud Messaging (FCM) push notifications.',
      'Fast static hosting and real-time crash/performance monitoring.',
    ],
    applications:
      'Popular for mobile apps, real-time chat, collaborative tools, and rapid MVP launches.',
    whatWeBuild:
      'Real-time React Native and Flutter backends, authenticated web apps, and serverless notification pipelines.',
    benefits:
      'Eliminates backend boilerplate, speeds up MVP delivery, and provides real-time sync out of the box.',
    related: ['React Native', 'Flutter', 'Google Cloud Platform', 'React.js'],
  },
  sqlite: {
    slug: 'sqlite',
    name: 'SQLite',
    category: 'Database Technologies',
    overview:
      'SQLite is a self-contained, serverless, zero-configuration SQL database engine embedded directly inside mobile, desktop, and edge applications.',
    keyFeatures: [
      'Zero-configuration single-file database with full ACID transactions.',
      'Minimal memory footprint and fast local read/write performance.',
      'Cross-platform compatibility across iOS, Android, Linux, and Windows.',
      'Ideal for offline-first storage and edge computing.',
    ],
    applications:
      'Used for local mobile app storage, offline-first PWAs, embedded IoT devices, and automated test suites.',
    whatWeBuild:
      'Offline-capable mobile data stores, embedded edge databases, and lightweight local analytics tools.',
    benefits:
      'Requires zero database server administration while delivering reliable relational SQL storage.',
    related: ['Flutter', 'React Native', 'Python', 'Kotlin'],
  },
  'google-cloud-platform': {
    slug: 'google-cloud-platform',
    name: 'Google Cloud Platform',
    category: 'Cloud & Infrastructure',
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
      'Offers best-in-class container orchestration, fast serverless data warehousing, and sustainable infrastructure.',
    related: ['Kubernetes', 'Docker', 'AWS', 'Machine Learning'],
  },
  docker: {
    slug: 'docker',
    name: 'Docker',
    category: 'Cloud & Infrastructure',
    overview:
      'Docker is a containerization platform that packages applications and their dependencies into lightweight, portable containers that run consistently everywhere.',
    keyFeatures: [
      'Reproducible container images defined via declarative Dockerfiles.',
      'Isolated runtime environments eliminating "works on my machine" issues.',
      'Multi-container local orchestration with Docker Compose.',
      'Seamless integration with Kubernetes, AWS ECS, and CI/CD pipelines.',
    ],
    applications:
      'Standard foundation for modern microservices, CI/CD build runners, and cloud-native deployments.',
    whatWeBuild:
      'Containerized full-stack applications, reproducible dev environments, and optimized multi-stage production images.',
    benefits:
      'Guarantees environment parity from developer laptop to production and simplifies horizontal scaling.',
    related: ['Kubernetes', 'AWS', 'Linux', 'GitHub Actions'],
  },
  kubernetes: {
    slug: 'kubernetes',
    name: 'Kubernetes',
    category: 'Cloud & Infrastructure',
    overview:
      'Kubernetes is an open-source container orchestration system for automating deployment, scaling, self-healing, and management of containerized applications.',
    keyFeatures: [
      'Automated horizontal pod autoscaling and rolling zero-downtime updates.',
      'Self-healing container restarts, health probes, and service discovery.',
      'Declarative YAML infrastructure with Ingress routing and secrets management.',
      'Managed cloud support via AWS EKS, Azure AKS, and Google GKE.',
    ],
    applications:
      'Used to run large-scale distributed microservices, high-availability SaaS platforms, and multi-region workloads.',
    whatWeBuild:
      'Production EKS/AKS/GKE clusters, Helm-managed microservice deployments, and resilient auto-scaling workloads.',
    benefits:
      'Maximizes infrastructure resilience, prevents downtime during deployments, and avoids cloud vendor lock-in.',
    related: ['Docker', 'Terraform', 'AWS', 'Google Cloud Platform'],
  },
  terraform: {
    slug: 'terraform',
    name: 'Terraform',
    category: 'Cloud & Infrastructure',
    overview:
      'Terraform by HashiCorp is an Infrastructure-as-Code (IaC) tool that lets teams provision, version, and manage cloud infrastructure declaratively.',
    keyFeatures: [
      'Declarative HCL syntax for AWS, Azure, Google Cloud, and Kubernetes.',
      'Execution plans (terraform plan) to preview infrastructure changes safely.',
      'Reusable infrastructure modules for VPCs, databases, and clusters.',
      'Remote state locking for safe multi-engineer collaboration.',
    ],
    applications:
      'Used to automate repeatable staging/production cloud environments and enforce infrastructure governance.',
    whatWeBuild:
      'Version-controlled cloud VPCs, multi-environment AWS/Azure stacks, and automated IaC pipelines.',
    benefits:
      'Eliminates manual cloud configuration drift, speeds up environment provisioning, and creates auditable infrastructure.',
    related: ['AWS', 'Microsoft Azure', 'Kubernetes', 'GitHub Actions'],
  },
  linux: {
    slug: 'linux',
    name: 'Linux',
    category: 'Cloud & Infrastructure',
    overview:
      'Linux is the open-source operating system foundation powering the vast majority of cloud servers, containers, and enterprise production infrastructure.',
    keyFeatures: [
      'Rock-solid stability, security permissions, and process isolation.',
      'Powerful shell scripting, systemd service management, and networking tools.',
      'Lightweight server distributions (Ubuntu, Debian, Alpine) for containers.',
      'Native support for every modern runtime, database, and DevOps tool.',
    ],
    applications:
      'Backbone of cloud VMs, Docker containers, CI/CD runners, and high-availability web servers.',
    whatWeBuild:
      'Hardened production server environments, automated bash deployment scripts, and container base images.',
    benefits:
      'Provides unmatched reliability, zero licensing cost, and complete operational control over server workloads.',
    related: ['Docker', 'AWS', 'Kubernetes', 'Git'],
  },
  'deep-learning': {
    slug: 'deep-learning',
    name: 'Deep Learning',
    category: 'AI & Machine Learning',
    overview:
      'Deep Learning is a subset of machine learning using multi-layered neural networks to model complex patterns in vision, language, audio, and structured data.',
    keyFeatures: [
      'Convolutional (CNN), recurrent, and transformer neural architectures.',
      'Transfer learning and fine-tuning on domain-specific datasets.',
      'GPU-accelerated training and quantized production inference.',
      'High accuracy on unstructured image, text, and time-series data.',
    ],
    applications:
      'Powers intelligent document extraction, visual inspection, speech recognition, and advanced recommendation systems.',
    whatWeBuild:
      'Custom neural network models, fine-tuned transformer pipelines, and GPU-backed inference APIs.',
    benefits:
      'Solves complex perception and prediction problems where traditional rule-based software falls short.',
    related: ['PyTorch', 'TensorFlow', 'Machine Learning', 'Computer Vision'],
  },
  'natural-language-processing': {
    slug: 'natural-language-processing',
    name: 'Natural Language Processing',
    category: 'AI & Machine Learning',
    overview:
      'Natural Language Processing (NLP) enables software to understand, extract meaning from, classify, and generate human language across documents and conversations.',
    keyFeatures: [
      'Named entity recognition (NER), sentiment analysis, and text classification.',
      'Semantic search, embeddings, and retrieval-augmented generation (RAG).',
      'Multilingual document parsing and automated summarization.',
      'Integration with transformer models and vector databases.',
    ],
    applications:
      'Used in intelligent customer support assistants, contract analysis, semantic knowledge search, and content moderation.',
    whatWeBuild:
      'Semantic search engines, document intelligence pipelines, and domain-specific conversational AI assistants.',
    benefits:
      'Automates manual text processing at scale and turns unstructured documents into searchable knowledge.',
    related: ['Generative AI', 'Python', 'PyTorch', 'Machine Learning'],
  },
  'computer-vision': {
    slug: 'computer-vision',
    name: 'Computer Vision',
    category: 'AI & Machine Learning',
    overview:
      'Computer Vision enables software systems to interpret, classify, and extract actionable insights from images and live video streams.',
    keyFeatures: [
      'Object detection, image segmentation, and optical character recognition (OCR).',
      'Automated defect detection and visual quality inspection.',
      'Real-time video stream processing and edge inference optimization.',
      'Integration with OpenCV, PyTorch, and TensorFlow.',
    ],
    applications:
      'Applied in manufacturing quality control, automated invoice/ID scanning, retail shelf analytics, and medical imaging.',
    whatWeBuild:
      'Automated OCR document scanners, visual inspection pipelines, and real-time image classification APIs.',
    benefits:
      'Reduces manual visual inspection errors, speeds up document intake, and automates physical-world monitoring.',
    related: ['Deep Learning', 'PyTorch', 'TensorFlow', 'Python'],
  },
  tensorflow: {
    slug: 'tensorflow',
    name: 'TensorFlow',
    category: 'AI & Machine Learning',
    overview:
      'TensorFlow is Google’s end-to-end open-source machine learning platform for building, training, and deploying deep learning models across cloud and edge.',
    keyFeatures: [
      'High-level Keras API for rapid neural network prototyping.',
      'TensorFlow Serving and TFLite for scalable cloud and mobile deployment.',
      'Distributed multi-GPU/TPU training support.',
      'TensorBoard visualization for metrics, graphs, and embeddings.',
    ],
    applications:
      'Used in production recommendation engines, forecasting models, computer vision, and mobile on-device ML.',
    whatWeBuild:
      'Production-served neural models, mobile TFLite integrations, and scalable cloud ML pipelines.',
    benefits:
      'Provides mature production serving tools and seamless deployment from cloud servers to mobile devices.',
    related: ['PyTorch', 'Deep Learning', 'Python', 'Google Cloud Platform'],
  },
  pytorch: {
    slug: 'pytorch',
    name: 'PyTorch',
    category: 'AI & Machine Learning',
    overview:
      'PyTorch is Meta’s open-source deep learning framework prized for dynamic computation graphs, Pythonic ergonomics, and leadership in modern AI/LLM research.',
    keyFeatures: [
      'Dynamic eager execution for intuitive debugging and experimentation.',
      'Rich ecosystem including Hugging Face Transformers, TorchVision, and Lightning.',
      'Native CUDA GPU acceleration and distributed training.',
      'TorchScript and ONNX export for optimized production inference.',
    ],
    applications:
      'Standard framework for custom LLM fine-tuning, NLP pipelines, computer vision, and research-to-production AI.',
    whatWeBuild:
      'Fine-tuned transformer models, custom deep learning architectures, and high-speed ONNX/GPU inference services.',
    benefits:
      'Accelerates AI experimentation-to-production cycles with the richest ecosystem of pre-trained models.',
    related: ['Deep Learning', 'Natural Language Processing', 'TensorFlow', 'Python'],
  },
  'scikit-learn': {
    slug: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'AI & Machine Learning',
    overview:
      'Scikit-learn is Python’s premier machine learning library for classical supervised and unsupervised algorithms, preprocessing, and model evaluation.',
    keyFeatures: [
      'Consistent APIs for classification, regression, clustering, and dimensionality reduction.',
      'Built-in feature scaling, cross-validation, and hyperparameter tuning pipelines.',
      'Fast, lightweight execution on tabular business datasets.',
      'Seamless integration with Pandas and NumPy.',
    ],
    applications:
      'Ideal for churn prediction, credit scoring, demand forecasting, and tabular anomaly detection.',
    whatWeBuild:
      'Tabular predictive analytics models, customer segmentation engines, and explainable ML pipelines.',
    benefits:
      'Delivers fast, interpretable, and cost-effective ML solutions without heavy GPU infrastructure.',
    related: ['Machine Learning', 'Python', 'Pandas', 'NumPy'],
  },
  'generative-ai': {
    slug: 'generative-ai',
    name: 'Generative AI',
    category: 'AI & Machine Learning',
    overview:
      'Generative AI leverages large language models (LLMs) and multimodal foundation models to synthesize text, code, summaries, and intelligent workflows.',
    keyFeatures: [
      'Retrieval-Augmented Generation (RAG) grounded in private company data.',
      'Structured tool calling, agentic workflows, and prompt orchestration.',
      'Guardrails for citation accuracy, PII redaction, and cost control.',
      'API integration with leading cloud and open-weights foundation models.',
    ],
    applications:
      'Powers enterprise knowledge copilots, automated support triage, report drafting, and workflow automation.',
    whatWeBuild:
      'Custom RAG knowledge assistants, automated document copilots, and AI-augmented SaaS features.',
    benefits:
      'Multiplies team productivity, unlocks instant answers from company data, and creates differentiated product experiences.',
    related: ['Natural Language Processing', 'Python', 'FastAPI', 'Machine Learning'],
  },
  gitlab: {
    slug: 'gitlab',
    name: 'GitLab',
    category: 'DevOps & Version Control',
    overview:
      'GitLab is a unified DevSecOps platform combining Git repository hosting, merge requests, built-in CI/CD pipelines, and container registries.',
    keyFeatures: [
      'Integrated GitLab CI/CD YAML pipelines with auto-scaling runners.',
      'Built-in container registry, security scanning, and environment approvals.',
      'Merge request reviews, code owners, and issue tracking in one platform.',
      'Self-hosted or cloud SaaS deployment options for strict compliance.',
    ],
    applications:
      'Used by enterprise engineering teams seeking an all-in-one source control and CI/CD platform.',
    whatWeBuild:
      'End-to-end GitLab CI/CD delivery pipelines, automated security gates, and self-hosted DevSecOps setups.',
    benefits:
      'Consolidates DevOps tooling into a single auditable platform and accelerates secure software releases.',
    related: ['Git', 'Docker', 'Kubernetes', 'Jenkins'],
  },
  bitbucket: {
    slug: 'bitbucket',
    name: 'Bitbucket',
    category: 'DevOps & Version Control',
    overview:
      'Bitbucket is Atlassian’s Git repository management solution built for professional teams with native Jira integration and Bitbucket Pipelines.',
    keyFeatures: [
      'Deep two-way integration with Jira issues, sprints, and Confluence.',
      'Bitbucket Pipelines for automated build, test, and cloud deployment.',
      'Branch permissions, pull request checks, and merge strategies.',
      'Enterprise IP allowlisting and SSO governance.',
    ],
    applications:
      'Preferred by organizations running Atlassian Jira and Confluence for agile project delivery.',
    whatWeBuild:
      'Jira-linked Git workflows, automated Bitbucket Pipelines, and governed multi-team repositories.',
    benefits:
      'Connects code commits directly to agile tickets and streamlines release traceability.',
    related: ['Git', 'GitHub', 'GitLab', 'Jenkins'],
  },
  jenkins: {
    slug: 'jenkins',
    name: 'Jenkins',
    category: 'DevOps & Version Control',
    overview:
      'Jenkins is a battle-tested, open-source automation server supporting customizable CI/CD pipelines across virtually any language, cloud, or on-premise target.',
    keyFeatures: [
      'Declarative and scripted Jenkinsfile pipelines-as-code.',
      'Massive plugin ecosystem for Docker, Kubernetes, AWS, SonarQube, and testing.',
      'Distributed master-agent build execution for parallel workloads.',
      'Full self-hosted control for regulated or hybrid environments.',
    ],
    applications:
      'Used for automated enterprise builds, nightly regression suites, and multi-stage on-premise/cloud deployments.',
    whatWeBuild:
      'Custom Jenkinsfile CI/CD pipelines, automated test orchestration, and containerized build agents.',
    benefits:
      'Automates repetitive build/release steps and adapts to complex legacy or hybrid infrastructure.',
    related: ['Git', 'Docker', 'Linux', 'GitLab'],
  },
  'github-actions': {
    slug: 'github-actions',
    name: 'GitHub Actions',
    category: 'DevOps & Version Control',
    overview:
      'GitHub Actions is GitHub’s native workflow automation engine for running CI/CD tests, builds, security checks, and cloud deployments directly on repository events.',
    keyFeatures: [
      'Event-driven YAML workflows triggered by pushes, pull requests, and releases.',
      'Matrix builds across Linux, macOS, Windows, and multiple runtime versions.',
      'Reusable marketplace actions and OIDC keyless cloud authentication.',
      'Tightly integrated PR status checks and environment protection rules.',
    ],
    applications:
      'Standard CI/CD automation for modern web, mobile, and cloud repositories hosted on GitHub.',
    whatWeBuild:
      'Zero-downtime deployment workflows, automated lint/test PR gates, and multi-environment release pipelines.',
    benefits:
      'Eliminates external CI server maintenance and delivers fast feedback directly inside every pull request.',
    related: ['GitHub', 'Git', 'Docker', 'Terraform'],
  },
  tableau: {
    slug: 'tableau',
    name: 'Tableau',
    category: 'Data Analytics & Visualization',
    overview:
      'Tableau is an enterprise visual analytics platform that transforms complex datasets into interactive, shareable dashboards and executive stories.',
    keyFeatures: [
      'Drag-and-drop visual exploration across SQL, cloud warehouses, and spreadsheets.',
      'Interactive filters, drill-downs, and geospatial mapping.',
      'Live database connections and scheduled in-memory Hyper extracts.',
      'Enterprise governance with Tableau Server and Tableau Cloud.',
    ],
    applications:
      'Used by executive, marketing, finance, and operations teams for interactive KPI monitoring and exploratory BI.',
    whatWeBuild:
      'Executive Tableau workbooks, automated warehouse connections, and embedded customer analytics.',
    benefits:
      'Turns raw enterprise data into clear visual stories that drive faster, evidence-based decisions.',
    related: ['Power BI', 'PostgreSQL', 'Microsoft SQL Server', 'Python'],
  },
  'microsoft-excel': {
    slug: 'microsoft-excel',
    name: 'Microsoft Excel',
    category: 'Data Analytics & Visualization',
    overview:
      'Microsoft Excel is the ubiquitous spreadsheet and business modeling tool, enhanced with Power Query, PivotTables, and automated data connectors.',
    keyFeatures: [
      'Power Query (Get & Transform) for repeatable data cleaning and merging.',
      'PivotTables, XLOOKUP, and dynamic array formulas for financial modeling.',
      'Direct integration with Power BI datasets and SQL/CSV exports.',
      'VBA and Office Scripts for workflow automation.',
    ],
    applications:
      'Essential for financial modeling, operational reporting, ad-hoc data audits, and business-user data workflows.',
    whatWeBuild:
      'Automated Excel reporting templates, Power Query ETL workbooks, and seamless Excel-to-Power BI pipelines.',
    benefits:
      'Meets business teams in the tool they already know while eliminating manual copy-paste reporting errors.',
    related: ['Power BI', 'Tableau', 'Pandas', 'Microsoft SQL Server'],
  },
  r: {
    slug: 'r',
    name: 'R',
    category: 'Data Analytics & Visualization',
    overview:
      'R is a specialized statistical programming language and environment built for rigorous data analysis, hypothesis testing, and publication-grade visualization.',
    keyFeatures: [
      'Rich statistical modeling, time-series forecasting, and econometrics packages.',
      'Tidyverse (dplyr, tidyr) and ggplot2 for expressive data wrangling and charts.',
      'R Markdown and Shiny for reproducible reports and interactive data apps.',
      'Strong academic and biostatistics validation.',
    ],
    applications:
      'Applied in healthcare biostatistics, financial risk modeling, A/B experimentation, and academic research.',
    whatWeBuild:
      'Statistical forecasting scripts, Shiny analytical web apps, and automated research reporting pipelines.',
    benefits:
      'Provides deep statistical rigor and publication-quality visualizations for specialized analytical teams.',
    related: ['Python', 'Pandas', 'Power BI', 'Machine Learning'],
  },
  'apache-spark': {
    slug: 'apache-spark',
    name: 'Apache Spark',
    category: 'Data Analytics & Visualization',
    overview:
      'Apache Spark is a unified, distributed analytics engine designed for large-scale batch ETL, SQL querying, and real-time stream processing.',
    keyFeatures: [
      'In-memory distributed computing across clusters for high-speed ETL.',
      'PySpark, Spark SQL, and Structured Streaming APIs.',
      'Fault-tolerant processing of terabyte- and petabyte-scale datasets.',
      'Native cloud support on AWS EMR, Databricks, and GCP Dataproc.',
    ],
    applications:
      'Powers enterprise data lakes, clickstream processing, large-scale feature engineering, and batch reporting.',
    whatWeBuild:
      'Distributed PySpark ETL pipelines, real-time streaming processors, and cloud data lake transformations.',
    benefits:
      'Processes massive datasets orders of magnitude faster than single-node scripts with built-in fault tolerance.',
    related: ['Python', 'Pandas', 'AWS', 'PostgreSQL'],
  },
  pandas: {
    slug: 'pandas',
    name: 'Pandas',
    category: 'Data Analytics & Visualization',
    overview:
      'Pandas is Python’s foundational data manipulation and analysis library, offering fast, expressive DataFrame structures for tabular and time-series data.',
    keyFeatures: [
      'DataFrame and Series structures for intuitive filtering, grouping, and joining.',
      'Built-in readers/writers for CSV, Excel, Parquet, JSON, and SQL.',
      'Time-series resampling, rolling windows, and missing-data handling.',
      'Seamless bridge to NumPy, Scikit-learn, and visualization libraries.',
    ],
    applications:
      'Used in ETL scripts, data cleaning, exploratory data analysis, and ML feature preparation.',
    whatWeBuild:
      'Automated Python data cleaning pipelines, financial/operational ETL jobs, and ML feature engineering workflows.',
    benefits:
      'Turns complex multi-step spreadsheet transformations into fast, repeatable, version-controlled Python code.',
    related: ['Python', 'NumPy', 'Scikit-learn', 'Apache Spark'],
  },
  numpy: {
    slug: 'numpy',
    name: 'NumPy',
    category: 'Data Analytics & Visualization',
    overview:
      'NumPy is the fundamental package for scientific computing in Python, providing high-performance multidimensional arrays and vectorized mathematical operations.',
    keyFeatures: [
      'Contiguous C-backed ndarray for fast vectorized numerical computation.',
      'Linear algebra, Fourier transforms, random number generation, and broadcasting.',
      'Memory-efficient numerical processing orders of magnitude faster than Python loops.',
      'Core foundation beneath Pandas, Scikit-learn, PyTorch, and TensorFlow.',
    ],
    applications:
      'Used in numerical simulations, quantitative finance, signal processing, and machine learning math pipelines.',
    whatWeBuild:
      'High-speed numerical computation modules, quantitative modeling scripts, and scientific data pipelines.',
    benefits:
      'Brings near-C numerical speed to Python codebases with clean, concise array syntax.',
    related: ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow'],
  },
  figma: {
    slug: 'figma',
    name: 'Figma',
    category: 'UI/UX Design Tools',
    overview:
      'Figma is a collaborative, browser-based interface design and prototyping tool used to craft wireframes, responsive UI screens, and scalable design systems.',
    keyFeatures: [
      'Real-time multiplayer design collaboration and developer inspect handoff.',
      'Auto-layout, component variants, and tokenized color/typography variables.',
      'Interactive clickable prototypes for rapid stakeholder and user validation.',
      'Plugin ecosystem for accessibility contrast checks and icon workflows.',
    ],
    applications:
      'Used for website wireframes, SaaS dashboard UI design, mobile app screens, and multi-product design systems.',
    whatWeBuild:
      'Pixel-accurate UI mockups, interactive prototypes, and developer-ready design token libraries.',
    benefits:
      'Aligns clients, designers, and engineers early and eliminates costly UI rework during development.',
    related: ['Adobe XD', 'Framer', 'Storybook', 'React.js'],
  },
  'adobe-xd': {
    slug: 'adobe-xd',
    name: 'Adobe XD',
    category: 'UI/UX Design Tools',
    overview:
      'Adobe XD is a vector-based UI/UX design and prototyping platform built for creating wireframes, user flows, and high-fidelity digital product mockups.',
    keyFeatures: [
      'Repeat grids and responsive resize for fast multi-screen layout iteration.',
      'Interactive transitions and shareable review links for client feedback.',
      'Seamless asset integration with Adobe Illustrator and Photoshop.',
      'Component states for interactive buttons, menus, and forms.',
    ],
    applications:
      'Used for corporate website mockups, e-commerce storefront layouts, and interactive UX wireframes.',
    whatWeBuild:
      'Structured web wireframes, brand-aligned UI screens, and clickable client review prototypes.',
    benefits:
      'Speeds up early design exploration and streamlines visual asset preparation.',
    related: ['Figma', 'Framer', 'CSS3', 'Tailwind CSS'],
  },
  framer: {
    slug: 'framer',
    name: 'Framer',
    category: 'UI/UX Design Tools',
    overview:
      'Framer is an interactive design and motion prototyping tool for building fluid animations, responsive layouts, and high-craft web experiences.',
    keyFeatures: [
      'High-fidelity interactive transitions and spring physics animations.',
      'Responsive breakpoint previews across mobile, tablet, and desktop.',
      'Component-driven layout architecture closely aligned with React.',
      'Rapid visual validation of micro-interactions before production coding.',
    ],
    applications:
      'Used for interactive marketing pages, UI motion prototypes, and high-polish product showcases.',
    whatWeBuild:
      'Interactive motion prototypes and responsive landing page experiences.',
    benefits:
      'Validates real motion and responsiveness early so production interfaces feel crisp and polished.',
    related: ['Figma', 'React.js', 'Tailwind CSS', 'CSS3'],
  },
  storybook: {
    slug: 'storybook',
    name: 'Storybook',
    category: 'UI/UX Design Tools',
    overview:
      'Storybook is an open-source frontend workshop for building, documenting, and visually testing UI components in isolation.',
    keyFeatures: [
      'Isolated component sandbox covering all states, variants, and edge cases.',
      'Interactive controls and auto-generated prop documentation.',
      'Built-in accessibility (a11y) and responsive viewport testing addons.',
      'Shared living component catalog between designers and developers.',
    ],
    applications:
      'Used in enterprise design systems, SaaS dashboards, and multi-team React applications.',
    whatWeBuild:
      'Documented UI component libraries and reusable frontend design systems.',
    benefits:
      'Improves UI consistency across pages and catches visual regressions before release.',
    related: ['Figma', 'React.js', 'TypeScript', 'Tailwind CSS'],
  },
  'vs-code': {
    slug: 'vs-code',
    name: 'VS Code',
    category: 'Development Tools',
    overview:
      'Visual Studio Code is a fast, extensible code editor with built-in Git integration, TypeScript IntelliSense, and debugging tools.',
    keyFeatures: [
      'Rich TypeScript, JavaScript, Python, and CSS language intelligence.',
      'Integrated terminal, Git diff viewer, and step-through debugger.',
      'ESLint and Prettier integration for consistent code quality.',
      'Lightweight extension ecosystem for frameworks and cloud workflows.',
    ],
    applications:
      'Primary daily development environment for frontend, backend, and full-stack web engineering.',
    whatWeBuild:
      'Standardized workspace configs, linting rules, and clean, maintainable source code.',
    benefits:
      'Boosts developer productivity and enforces uniform formatting and code quality across teams.',
    related: ['Git', 'GitHub', 'Vite', 'TypeScript'],
  },
  vite: {
    slug: 'vite',
    name: 'Vite',
    category: 'Development Tools',
    overview:
      'Vite is a next-generation frontend build tool providing instant dev server startup, lightning-fast HMR, and optimized Rollup production bundles.',
    keyFeatures: [
      'Instant native ES module dev server with sub-second Hot Module Replacement.',
      'Tree-shaken, code-split production builds for fast page loads.',
      'First-class support for React, Vue, TypeScript, and Tailwind CSS.',
      'Lean configuration and fast CI build times.',
    ],
    applications:
      'Powers modern single-page web applications, admin dashboards, and corporate websites.',
    whatWeBuild:
      'Fast-loading React web applications and optimized production client bundles.',
    benefits:
      'Shortens build feedback loops and ships smaller, faster JavaScript bundles to end users.',
    related: ['React.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
  },
  postman: {
    slug: 'postman',
    name: 'Postman',
    category: 'Development Tools',
    overview:
      'Postman is an API development and testing platform used to design, test, document, and monitor REST and GraphQL endpoints.',
    keyFeatures: [
      'Shared API request collections and environment variables across teams.',
      'Automated contract assertions and response schema validation.',
      'Mock servers for parallel frontend and backend development.',
      'Clear interactive API documentation for partner integrations.',
    ],
    applications:
      'Used across every custom web app, CRM/ERP backend, payment gateway, and third-party integration.',
    whatWeBuild:
      'Verified REST APIs, automated endpoint test suites, and documented integration contracts.',
    benefits:
      'Prevents frontend-backend integration bugs and speeds up API delivery.',
    related: ['Node.js', 'Express.js', 'FastAPI', 'VS Code'],
  },
  vercel: {
    slug: 'vercel',
    name: 'Vercel',
    category: 'Deployment and Hosting',
    overview:
      'Vercel is a modern cloud deployment platform optimized for React and Next.js applications with global edge CDN, automatic SSL, and Git preview deployments.',
    keyFeatures: [
      'Zero-config Git push deployments with instant preview URLs for every branch.',
      'Global edge network caching for sub-second page delivery.',
      'Automatic HTTPS certificates and custom domain routing.',
      'Serverless functions and edge middleware support.',
    ],
    applications:
      'Hosts corporate websites, SaaS frontends, Next.js storefronts, and portfolio/CRM web apps.',
    whatWeBuild:
      'Continuous-deployment frontend hosting with instant rollbacks and global CDN speed.',
    benefits:
      'Eliminates manual server setup and keeps production sites fast and reliable worldwide.',
    related: ['Next.js', 'React.js', 'Vite', 'GitHub'],
  },
  netlify: {
    slug: 'netlify',
    name: 'Netlify',
    category: 'Deployment and Hosting',
    overview:
      'Netlify is a cloud web hosting and automation platform for modern static sites, single-page applications, and serverless web workflows.',
    keyFeatures: [
      'Automated Git-based builds, deploy previews, and instant atomic rollbacks.',
      'Global edge CDN with built-in asset optimization and redirects.',
      'Serverless functions and form handling support.',
      'Custom domains with managed SSL/TLS certificates.',
    ],
    applications:
      'Ideal for business websites, landing pages, documentation portals, and React web apps.',
    whatWeBuild:
      'Reliable automated web deployments with zero-downtime publishing.',
    benefits:
      'Simplifies hosting operations and ensures consistent global availability.',
    related: ['Vercel', 'Vite', 'React.js', 'Cloudflare'],
  },
  cloudflare: {
    slug: 'cloudflare',
    name: 'Cloudflare',
    category: 'Deployment and Hosting',
    overview:
      'Cloudflare provides global edge DNS, CDN caching, DDoS mitigation, SSL security, and serverless Workers to keep web platforms fast and protected.',
    keyFeatures: [
      'Global Anycast DNS and edge caching across hundreds of cities.',
      'Web Application Firewall (WAF), DDoS protection, and SSL/TLS encryption.',
      'Edge Workers and Pages for low-latency web delivery.',
      'Bandwidth optimization and bot mitigation.',
    ],
    applications:
      'Protects and accelerates business websites, e-commerce stores, and SaaS portals.',
    whatWeBuild:
      'Hardened DNS routing, edge caching rules, and protected production web perimeters.',
    benefits:
      'Improves global page load speeds while shielding websites from downtime and attacks.',
    related: ['AWS', 'Vercel', 'Netlify', 'Docker'],
  },
};

export const techCategoriesById = {
  frontend: {
    id: 'frontend',
    number: '01',
    label: 'Frontend',
    title: 'Frontend Technologies',
    description:
      'Modern frontend technologies for building responsive, interactive, accessible, and high-performance user interfaces.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Angular'],
  },
  backend: {
    id: 'backend',
    number: '02',
    label: 'Backend',
    title: 'Backend Technologies',
    description:
      'Robust server-side technologies for building secure APIs, managing application logic, handling data, and delivering scalable digital solutions.',
    techs: ['Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'Laravel', 'PHP', '.NET', 'Spring Boot'],
  },
  database: {
    id: 'database',
    number: '03',
    label: 'Database',
    title: 'Database Technologies',
    description:
      'Reliable relational, document, and in-memory database engines engineered for data integrity, speed, and high availability.',
    techs: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Firebase', 'Microsoft SQL Server', 'SQLite'],
  },
  'ui-ux-tools': {
    id: 'ui-ux-tools',
    number: '04',
    label: 'UI/UX Tools',
    title: 'UI/UX Design Tools',
    description:
      'Collaborative design, wireframing, prototyping, and component documentation tools for crafting user-friendly digital experiences.',
    techs: ['Figma', 'Adobe XD', 'Framer', 'Storybook'],
  },
  'dev-tools': {
    id: 'dev-tools',
    number: '05',
    label: 'Dev Tools',
    title: 'Development Tools',
    description:
      'Essential version control, code editing, build tooling, and API testing utilities that keep engineering velocity high.',
    techs: ['Git', 'GitHub', 'VS Code', 'Vite', 'Postman', 'GitHub Actions'],
  },
  deployment: {
    id: 'deployment',
    number: '06',
    label: 'Hosting & Cloud',
    title: 'Deployment and Hosting',
    description:
      'Reliable cloud platforms, edge CDNs, and containerization tools for fast, secure, zero-downtime production hosting.',
    techs: ['Vercel', 'Netlify', 'AWS', 'Cloudflare', 'Docker', 'Microsoft Azure', 'Google Cloud Platform'],
  },
  programming: {
    id: 'programming',
    number: '07',
    label: 'Programming',
    title: 'Programming Languages',
    description:
      'Powerful and versatile programming languages for developing scalable applications and solving complex business challenges.',
    techs: ['Java', 'C', 'C++', 'C#', 'Python', 'PHP', 'Ruby', 'Kotlin', 'Go', 'Rust'],
  },
  frameworks: {
    id: 'frameworks',
    number: '08',
    label: 'Frameworks',
    title: 'Frameworks & Libraries',
    description:
      'Modern frameworks and libraries that accelerate development, improve maintainability, and support scalable application architectures.',
    techs: ['Bootstrap', 'jQuery', 'Redux', 'Material UI', 'Flutter', 'React Native'],
  },
  'ai-ml': {
    id: 'ai-ml',
    number: '09',
    label: 'AI & Machine Learning',
    title: 'AI & Machine Learning',
    description:
      'Applied artificial intelligence, deep learning, NLP, computer vision, and generative AI systems built for real-world impact.',
    techs: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Computer Vision', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Generative AI'],
  },
};

export const slugByTechName = Object.values(technologiesBySlug).reduce((acc, tech) => {
  acc[tech.name] = tech.slug;
  return acc;
}, {});
