export const CORE_SERVICES = [
  {
    id: 1,
    slug: 'website-development',
    category: 'Web Presence',
    title: 'Website Development',
    description:
      'Business websites, corporate websites, dynamic websites and custom web applications.',
    deliverables: [
      'Business & Corporate Websites',
      'Dynamic CMS-Powered Sites',
      'Responsive Multi-Device Layouts',
      'Custom Web Applications',
    ],
    iconName: 'Globe',
  },
  {
    id: 2,
    slug: 'e-commerce-development',
    category: 'Online Retail',
    title: 'E-Commerce Development',
    description:
      'Online stores, shopping carts, payment gateway integration and inventory management.',
    deliverables: [
      'Custom Online Storefronts',
      'Shopping Cart & Checkout Flows',
      'Payment Gateway Integration',
      'Inventory & Order Management',
    ],
    iconName: 'ShoppingCart',
  },
  {
    id: 3,
    slug: 'uiux-design',
    category: 'Product Design',
    title: 'UI/UX Design',
    description:
      'Modern user interfaces, wireframes, prototypes and user-friendly experiences.',
    deliverables: [
      'Modern User Interfaces',
      'Wireframes & User Flows',
      'Interactive Prototypes',
      'User-Friendly Design Systems',
    ],
    iconName: 'Palette',
  },
  {
    id: 4,
    slug: 'custom-web-applications',
    category: 'Enterprise Software',
    title: 'Custom Web Applications',
    description:
      'Business portals, dashboards, CRM and workflow applications.',
    deliverables: [
      'Role-Based Business Portals',
      'Interactive Analytics Dashboards',
      'Custom CRM & ERP Systems',
      'Automated Workflow Applications',
    ],
    iconName: 'LayoutDashboard',
  },
  {
    id: 5,
    slug: 'seo-and-website-optimization',
    category: 'Growth & Speed',
    title: 'SEO & Website Optimization',
    description:
      'Technical SEO, website speed, performance and search visibility.',
    deliverables: [
      'Technical SEO Audits & Schema',
      'Core Web Vitals & Speed Tuning',
      'On-Page Search Visibility',
      'Asset & Bundle Optimization',
    ],
    iconName: 'Gauge',
  },
  {
    id: 6,
    slug: 'website-maintenance',
    category: 'Ongoing Support',
    title: 'Website Maintenance',
    description:
      'Website updates, security, backups, bug fixes and ongoing support.',
    deliverables: [
      'Routine Updates & Patching',
      'Security Hardening & Monitoring',
      'Automated Cloud Backups',
      'Rapid Bug Fixes & Support',
    ],
    iconName: 'ShieldCheck',
  },
];

export const subServicesContent = {
  'frontend-development': {
    // 1. Hero Section Data
    title: 'Frontend Development',
    subtitle: 'Fast. Interactive. User-Centric.',
    description: 'We create modern, responsive, and engaging user interfaces that deliver seamless experiences across all devices and browsers.',
    videoSrc: '/videos/frontend-dev.mp4',
    poster: '/images/frontend-dev-poster.jpg',

    // 2. Overview Section Data
    details: 'Our frontend development focuses on performance, accessibility, responsive design, and pixel-perfect implementation using the latest technologies. We build intuitive interfaces that enhance user engagement and business growth.',
    primaryStack: 'React • Next.js • Tailwind CSS • TypeScript',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Responsive UI Development',
        desc: 'Mobile-first, fully responsive interfaces that adapt seamlessly to desktops, tablets, and smartphones.'
      },
      {
        name: 'Interactive User Experience',
        desc: 'Smooth animations, dynamic components, and engaging micro-interactions powered by modern frontend frameworks.'
      },
      {
        name: 'Component-Based Architecture',
        desc: 'Reusable, scalable UI components built with React to accelerate development and simplify maintenance.'
      },
      {
        name: 'Performance Optimization',
        desc: 'Optimized loading speeds through lazy loading, code splitting, image optimization, and efficient rendering techniques.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Core Philosophy',
      title: 'Designed for',
      titleStroke: 'Experience',
      sidebar: "Great frontend development isn't just about beautiful interfaces—it's about creating intuitive, accessible, and high-performance experiences that users love."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Responsiveness',
        tag: 'Mobile-First',
        desc: 'Crafting adaptive layouts that provide a consistent experience across every screen size and device.'
      },
      {
        title: 'Accessibility',
        tag: 'WCAG Ready',
        desc: 'Building inclusive interfaces with semantic HTML, keyboard navigation, and accessibility best practices.'
      },
      {
        title: 'Performance',
        tag: 'Optimized UI',
        desc: 'Delivering lightning-fast user experiences through efficient rendering, optimized assets, and modern frontend techniques.'
      }
    ]
  },
  'web-development': {
    // 1. Hero Section Data
    title: 'Web Development',
    subtitle: 'Scalable. Performant. Future-Proof.',
    description: 'We build high-performance web applications using modern frameworks to ensure your digital presence is both fast and secure.',
    videoSrc: '/videos/web-dev.mp4',
    poster: '/images/web-dev-poster.jpg',

    // 2. Overview Section Data
    details: 'Our stack includes React, Next.js, and Node.js, focusing on clean code, architectural integrity, and SEO optimization. We specialize in turning complex requirements into seamless digital experiences.',
    primaryStack: 'React • Tailwind • Node.js • Next.js',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Custom Web Apps',
        desc: 'Tailored solutions built from the ground up to solve specific business challenges and automate workflows.'
      },
      {
        name: 'E-commerce Solutions',
        desc: 'High-conversion storefronts with headless architecture and seamless payment gateway integrations.'
      },
      {
        name: 'CMS Integration',
        desc: 'Implementation of Headless CMS options like Sanity or Strapi, giving you full control over your content.'
      },
      {
        name: 'API Development',
        desc: 'Building robust RESTful and GraphQL APIs to power your mobile apps and third-party integrations.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Core Philosophy',
      title: 'Engineered for',
      titleStroke: 'Longevity',
      sidebar: "We don't just write code; we build digital assets that evolve with your business and survive the test of technological shifts."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Performance',
        tag: 'Speed Focused',
        desc: 'Optimized for Core Web Vitals to support fast interaction and dependable search engine visibility.'
      },
      {
        title: 'Scalability',
        tag: 'Cloud-Ready',
        desc: 'Architected to handle growing user traffic smoothly through caching and clean server deployment.'
      },
      {
        title: 'Security',
        tag: 'Zero-Trust',
        desc: 'Hardened against modern vulnerabilities with end-to-end encryption, SSL, and automated security patching.'
      }
    ]
  },
  'mobile-apps': {
    // 1. Hero Section Data
    title: 'Mobile Apps',
    subtitle: 'Native. Hybrid. Multi-Platform.',
    description: 'We craft immersive mobile experiences that live in your users pockets and drive daily engagement through seamless interaction.',
    videoSrc: '/videos/mobile-apps.mp4',
    poster: '/images/mobile-poster.jpg',

    // 2. Overview Section Data
    details: 'Our mobile expertise spans across native iOS and Android development to high-efficiency cross-platform frameworks. We focus on low-latency performance, intuitive haptics, and robust offline capabilities.',
    primaryStack: 'React Native • Swift • Flutter • Kotlin',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Native Development',
        desc: 'Leveraging Swift and Kotlin to build high-performance applications that utilize the full power of device hardware.'
      },
      {
        name: 'Cross-Platform',
        desc: 'Writing one codebase for both iOS and Android using React Native or Flutter, significantly reducing time-to-market.'
      },
      {
        name: 'App Store Opt.',
        desc: 'Strategic technical setup and metadata optimization to ensure your app ranks high on Google Play and Apple App Store.'
      },
      {
        name: 'Offline-First',
        desc: 'Building robust local database sync engines so your users stay productive even without an active internet connection.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Mobile First',
      title: 'Seamlessly',
      titleStroke: 'Integrated',
      sidebar: "Mobile is not just a platform; it is the most personal touchpoint your brand has with its users. We treat it with that level of precision."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'User Flow',
        tag: 'Thumb-Friendly',
        desc: 'Meticulously designed navigation patterns that prioritize ergonomics and reduce cognitive load during use.'
      },
      {
        title: 'Responsiveness',
        tag: 'Fluid UI',
        desc: 'Smooth animations and transitions that maintain a responsive feel across modern mobile devices.'
      },
      {
        title: 'Connectivity',
        tag: 'Robust Sync',
        desc: 'Intelligent data handling that manages low-bandwidth environments without interrupting the user experience.'
      }
    ]
  },
  'cloud-architecture': {
    // 1. Hero Section Data
    title: 'Cloud Architecture',
    subtitle: 'Scalable. Resilient. Secure.',
    description: 'We design and deploy reliable cloud infrastructures that help your business scale smoothly without operational compromise.',
    videoSrc: '/videos/cloud-architecture.mp4',
    poster: '/images/cloud-poster.jpg',

    // 2. Overview Section Data
    details: 'Our architectural approach focuses on reliability and cost-efficiency. By leveraging containerization and managed cloud services, we build systems that scale cleanly alongside your growing user base.',
    primaryStack: 'AWS • Azure • Docker • Kubernetes • Terraform',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Infrastructure as Code',
        desc: 'Automating environment setup using Terraform and CloudFormation for repeatable, error-free deployments across regions.'
      },
      {
        name: 'Serverless Systems',
        desc: 'Reducing infrastructure overhead and costs by scaling compute power exactly when needed with AWS Lambda or Azure Functions.'
      },
      {
        name: 'Cloud Migration',
        desc: 'Seamlessly transitioning legacy systems to the cloud with zero data loss and minimal downtime through proven migration patterns.'
      },
      {
        name: 'DevOps & CI/CD',
        desc: 'Streamlining your development cycle with automated pipelines that deploy updates reliably and securely at high frequency.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Strategic Scaling',
      title: 'Architected for',
      titleStroke: 'Resilience',
      sidebar: "Infrastructure is the foundation of innovation. We build cloud environments that don't just host your code, but actively protect your business."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Cost Control',
        tag: 'Efficiency',
        desc: 'Identifying and eliminating cloud waste through precise resource allocation and intelligent auto-scaling policies.'
      },
      {
        title: 'Disaster Recovery',
        tag: 'High Availability',
        desc: 'Implementing multi-region failovers and automated backup systems to ensure your data is always accessible and safe.'
      },
      {
        title: 'Automation',
        tag: 'Self-Healing',
        desc: 'Systems designed to automatically detect failures and restart services without manual intervention or downtime.'
      }
    ]
  },
  'quality-assurance': {
    // 1. Hero Section Data
    title: 'Quality Assurance',
    subtitle: 'Reliable. Precise. Bug-Free.',
    description: 'We ensure your digital products perform flawlessly under every condition, protecting your brand reputation and user trust through rigorous validation.',
    videoSrc: '/videos/quality-assurance.mp4',
    poster: '/images/qa-poster.jpg',

    // 2. Overview Section Data
    details: 'Our comprehensive testing methodology covers everything from manual exploration to high-speed automated regression suites. we don’t just find bugs; we prevent them by integrating quality into the very start of your development lifecycle.',
    primaryStack: 'Cypress • Selenium • Jest • Postman • Playwright',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Automated Testing',
        desc: 'Implementing end-to-end testing frameworks that run thousands of scenarios in minutes, catching regressions instantly.'
      },
      {
        name: 'Performance & Load',
        desc: 'Testing your application under realistic usage loads to identify bottlenecks and keep the system responsive.'
      },
      {
        name: 'API Validation',
        desc: 'Ensuring your data layers are secure and efficient with automated contract testing and schema validation.'
      },
      {
        name: 'Security Auditing',
        desc: 'Proactively identifying vulnerabilities and aligning your data handling with practical security best practices.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Zero Defect Policy',
      title: 'Commitment to',
      titleStroke: 'Precision',
      sidebar: "Quality is not an act, it is a habit. We weave testing into the DNA of your product to ensure it never fails when it matters most."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'User Experience',
        tag: 'Frictionless',
        desc: 'Testing beyond the code to ensure that every interaction is logical, intuitive, and satisfying for the end user.'
      },
      {
        title: 'Regression',
        tag: 'Continuous',
        desc: 'Automated checks that verify new features never break existing functionality, maintaining a stable baseline.'
      },
      {
        title: 'Reliability',
        tag: 'Edge Tested',
        desc: 'Verifying edge cases and business rules so your software behaves predictably across scenarios.'
      }
    ]
  },
  'digital-product-strategy': {
    // 1. Hero Section Data
    title: 'Product Strategy',
    subtitle: 'Vision. Roadmap. Market-Fit.',
    description: 'We align your business goals with user needs to define a clear, actionable path from concept to market leadership.',
    videoSrc: '/videos/product-strategy.mp4',
    poster: '/images/strategy-poster.jpg',

    // 2. Overview Section Data
    details: 'Digital Product Strategy is the blueprint for success. We dive deep into market research, competitive analysis, and user behavior to ensure your product doesn’t just function—it thrives in a crowded digital landscape.',
    primaryStack: 'Market Analysis • MVP Definition • User Research • ROI Modeling',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Market Intelligence',
        desc: 'Analyzing industry trends and competitor landscapes to identify unique opportunities for disruption.'
      },
      {
        name: 'MVP Definition',
        desc: 'Prioritizing core features that deliver maximum value with minimum waste, accelerating your time-to-market.'
      },
      {
        name: 'Growth Mapping',
        desc: 'Developing long-term product roadmaps that scale with your user base and adapt to shifting market demands.'
      },
      {
        name: 'Monetization Strategy',
        desc: 'Designing sustainable revenue models—from SaaS subscriptions to marketplace fees—tailored to your product.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Strategic Intent',
      title: 'Built for',
      titleStroke: 'Purpose',
      sidebar: "A great product starts with a 'Why'. We ensure every feature serves a strategic objective and every line of code contributes to your bottom line."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Validation',
        tag: 'Data-Driven',
        desc: 'Testing assumptions with real users early and often to eliminate guesswork before development begins.'
      },
      {
        title: 'Agility',
        tag: 'Lean Mindset',
        desc: 'Maintaining a flexible roadmap that allows for quick pivots based on feedback and performance metrics.'
      },
      {
        title: 'Value',
        tag: 'High ROI',
        desc: 'Ensuring your investment is focused on high-impact features that drive user retention and business growth.'
      }
    ]
  },
  'product-discovery': {
    // 1. Hero Section Data
    title: 'Product Discovery',
    subtitle: 'Uncover. Validate. De-risk.',
    description: 'We bridge the gap between business ideas and user reality through intensive research and evidence-based validation.',
    videoSrc: '/videos/discovery-process.mp4',
    poster: '/images/discovery-poster.jpg',

    // 2. Overview Section Data
    details: 'Product Discovery is our process of deeply understanding the problem space. We use design thinking and empathy mapping to ensure we are building the right thing for the right people, saving months of wasted development time.',
    primaryStack: 'User Interviews • Empathy Mapping • Journey Design • Prototyping',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'User Research',
        desc: 'Conducting in-depth interviews and ethnographic studies to uncover the "pain points" users didn’t even know they had.'
      },
      {
        name: 'Journey Mapping',
        desc: 'Visualizing the end-to-end user experience to identify friction points and opportunities for delight.'
      },
      {
        name: 'Rapid Experimentation',
        desc: 'Running "smoke tests" and concierge MVPs to validate demand before committing to full-scale engineering.'
      },
      {
        name: 'Problem Reframing',
        desc: 'Moving beyond surface-level requests to solve the underlying business challenges that drive true value.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Evidence Over Ego',
      title: 'Built on',
      titleStroke: 'Insight',
      sidebar: "We don't build based on assumptions. We build based on evidence. Discovery is the insurance policy for your product's success."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Empathy',
        tag: 'Human-Centric',
        desc: 'Walking in the user’s shoes to understand the emotional and functional drivers behind their behavior.'
      },
      {
        title: 'Clarity',
        tag: 'Sharp Focus',
        desc: 'Cutting through the noise of "nice-to-have" features to focus on the "must-have" value proposition.'
      },
      {
        title: 'Velocity',
        tag: 'Fast Learning',
        desc: 'Failing fast and learning faster. We aim to reach the "Aha!" moment in the shortest time possible.'
      }
    ]
  },
  'rapid-prototyping': {
    // 1. Hero Section Data
    title: 'Rapid Prototyping',
    subtitle: 'Visualize. Iterate. Validate.',
    description: 'We turn abstract concepts into interactive, clickable realities in days, allowing you to test ideas before investing in full-scale development.',
    videoSrc: '/videos/prototyping-loop.mp4',
    poster: '/images/prototype-poster.jpg',

    // 2. Overview Section Data
    details: 'Rapid Prototyping is the most efficient way to align stakeholders and test user assumptions. By building high-fidelity interactive models, we uncover usability issues early and provide a clear vision for the final engineering phase.',
    primaryStack: 'Figma • Framer • Low-Code Tools • Interactive Mockups',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Clickable Wireframes',
        desc: 'Low-fidelity structural blueprints focused on information architecture and user flow without design distractions.'
      },
      {
        name: 'High-Fidelity Mockups',
        desc: 'Pixel-perfect, interactive prototypes that look and feel like the finished product to secure stakeholder buy-in.'
      },
      {
        name: 'Usability Testing',
        desc: 'Watching real users interact with the prototype to identify friction points and navigation hurdles.'
      },
      {
        name: 'Functional Proofs',
        desc: 'Creating small-scale "code prototypes" to prove that complex technical integrations are feasible.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Fail Fast, Learn Faster',
      title: 'Concept to',
      titleStroke: 'Reality',
      sidebar: "A prototype is worth a thousand meetings. We help you skip the circular debates and get straight to the evidence that drives decisions."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Speed',
        tag: 'Quick Turns',
        desc: 'Moving from "What if?" to a clickable model in record time to maintain project momentum.'
      },
      {
        title: 'Clarity',
        tag: 'Visual Specs',
        desc: 'Providing developers with a crystal-clear reference point, reducing miscommunication and rework.'
      },
      {
        title: 'Confidence',
        tag: 'Risk Reduction',
        desc: 'Ensuring that when you finally commit to code, you are building a product that users have already validated.'
      }
    ]
  },
  'technology-strategy': {
    // 1. Hero Section Data
    title: 'Tech Strategy',
    subtitle: 'Future-Proof. Scalable. Modern.',
    description: 'We architect the technical foundations that empower your business to innovate faster and survive the shifts of a volatile digital landscape.',
    videoSrc: '/videos/tech-blueprint.mp4',
    poster: '/images/tech-strategy-poster.jpg',

    // 2. Overview Section Data
    details: 'Technology Strategy is about making informed choices today that won’t become technical debt tomorrow. We evaluate your current stack, identify bottlenecks, and design a roadmap that balances cutting-edge innovation with enterprise-grade stability.',
    primaryStack: 'Stack Audits • Migration Paths • Tech Roadmapping • Build vs Buy',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Stack Modernization',
        desc: 'Identifying aging technologies and creating phased migration plans to modern frameworks without disrupting operations.'
      },
      {
        name: 'Build vs Buy Analysis',
        desc: 'Helping you decide when to develop custom internal tools versus integrating established third-party SaaS solutions.'
      },
      {
        name: 'Architecture Audits',
        desc: 'Deep-dive reviews of your existing codebases to uncover security risks, performance leaks, and scaling barriers.'
      },
      {
        name: 'AI & Data Readiness',
        desc: 'Preparing your infrastructure to leverage Large Language Models and advanced data analytics for competitive advantage.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Architectural Integrity',
      title: 'Infrastructure as',
      titleStroke: 'Strategy',
      sidebar: "Technology should never be a bottleneck. We ensure your technical stack is a competitive weapon that accelerates your business goals."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Scalability',
        tag: 'Elastic Growth',
        desc: 'Designing systems that expand effortlessly with user demand, avoiding the "success catastrophe" of crashing under load.'
      },
      {
        title: 'Sustainability',
        tag: 'Low Debt',
        desc: 'Prioritizing maintainable code and modular architecture so your team can ship features faster and with fewer bugs.'
      },
      {
        title: 'Innovation',
        tag: 'Future-Ready',
        desc: 'Keeping a pulse on emerging tech to ensure your business is ready to adopt AI and edge computing as they mature.'
      }
    ]
  },
  'uiux-design': {
    // 1. Hero Section Data
    title: 'UI/UX Design',
    subtitle: 'Human-Centric. Aesthetic. Intuitive.',
    description: 'We blend visual clarity with practical user-flow research to design interfaces that look refined, feel effortless to navigate, and turn complex business workflows into intuitive digital experiences.',
    videoSrc: '/videos/uiux-design.mp4',
    poster: '/images/uiux-poster.jpg',

    // 2. Overview Section Data
    details: 'Our design philosophy is rooted in the balance of form and function. We prioritize accessibility and emotional resonance, ensuring that every pixel serves a purpose and every interaction feels like a natural extension of the user’s intent.',
    primaryStack: 'Figma • Adobe CC • Prototyping • Design Systems',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'User Interface (UI)',
        desc: 'Crafting high-fidelity visual languages that define your brand’s digital identity through typography, color, and motion.'
      },
      {
        name: 'Experience Design (UX)',
        desc: 'Architecting seamless user journeys through wireframing and flow optimization to eliminate friction and delight users.'
      },
      {
        name: 'Design Systems',
        desc: 'Building scalable libraries of reusable components to ensure visual consistency and accelerate future development.'
      },
      {
        name: 'Interaction Design',
        desc: 'Focusing on the "micro-moments"—the subtle animations and feedback loops that make a product feel alive and responsive.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Aesthetic Intelligence',
      title: 'Designing for',
      titleStroke: 'Emotion',
      sidebar: "Design is not just what it looks like; it's how it works. We create digital environments where beauty meets behavioral science."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Accessibility',
        tag: 'Inclusive',
        desc: 'Ensuring your product is usable by everyone, regardless of ability, by following strict WCAG standards and contrast ratios.'
      },
      {
        title: 'Consistency',
        tag: 'Unified',
        desc: 'Maintaining a cohesive look and feel across every screen to build user trust and reduce the learning curve.'
      },
      {
        title: 'Clarity',
        tag: 'Minimalist',
        desc: 'Removing unnecessary clutter to let your content shine and guide users toward their goals with zero distraction.'
      }
    ]
  },
  'brand-identity': {
    // 1. Hero Section Data
    title: 'Brand Identity',
    subtitle: 'Signature. Legacy. Impact.',
    description: 'We define the visual and verbal soul of your business, crafting a cohesive identity that resonates across every touchpoint.',
    videoSrc: '/videos/brand-identity.mp4',
    poster: '/images/brand-poster.jpg',

    // 2. Overview Section Data
    details: 'A brand is more than a logo—it’s a promise. We build comprehensive identity systems including typography, color theory, and voice guidelines that ensure your business stands out and stays memorable in a competitive market.',
    primaryStack: 'Visual Strategy • Logo Design • Typography • Brand Books',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Logo Systems',
        desc: 'Developing iconic marks and flexible wordmarks that maintain legibility and impact from mobile screens to massive billboards.'
      },
      {
        name: 'Visual Language',
        desc: 'Curating a unique palette of colors, textures, and graphic elements that evoke the right emotional response from your audience.'
      },
      {
        name: 'Brand Guidelines',
        desc: 'Documenting the "Source of Truth" for your brand to ensure consistency across internal teams and external partners.'
      },
      {
        name: 'Verbal Identity',
        desc: 'Defining your brand’s tone of voice and messaging pillars to ensure you speak to your customers with clarity and character.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Identity Matters',
      title: 'Crafting Your',
      titleStroke: 'Legacy',
      sidebar: "We don't just design graphics; we build the visual shorthand for your company's mission, values, and future aspirations."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Authenticity',
        tag: 'Original',
        desc: 'Ensuring your identity is rooted in truth, avoiding trends in favor of a timeless aesthetic that feels uniquely yours.'
      },
      {
        title: 'Cohesion',
        tag: 'Unified',
        desc: 'Creating a "Red Thread" that connects your website, social media, and physical products into a single, powerful story.'
      },
      {
        title: 'Adaptability',
        tag: 'Future-Proof',
        desc: 'Building responsive brand assets that perform beautifully across digital, print, and emerging spatial platforms.'
      }
    ]
  },
  'product-design': {
    // 1. Hero Section Data
    title: 'Product Design',
    subtitle: 'Holistic. Scalable. End-to-End.',
    description: 'We oversee the entire lifecycle of your digital product, ensuring that every feature aligns with user needs and business growth.',
    videoSrc: '/videos/product-design.mp4',
    poster: '/images/product-poster.jpg',

    // 2. Overview Section Data
    details: 'Product design is the intersection of business, technology, and user experience. We focus on long-term value, creating scalable design systems and feature roadmaps that allow your product to evolve gracefully over time.',
    primaryStack: 'Full-Cycle Design • Design Ops • Prototyping • User Research',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'End-to-End Design',
        desc: 'Managing everything from initial discovery and wireframing to high-fidelity handoff and post-launch iteration.'
      },
      {
        name: 'Design Ops',
        desc: 'Optimizing the workflow between design and engineering teams to ensure a frictionless transition from pixels to code.'
      },
      {
        name: 'Feature Evolution',
        desc: 'Strategizing how to add new functionality without cluttering the interface or alienating your existing user base.'
      },
      {
        name: 'Data-Informed Design',
        desc: 'Using A/B testing, heatmaps, and analytics to make objective design decisions that improve conversion and retention.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Living Systems',
      title: 'Built for',
      titleStroke: 'Evolution',
      sidebar: "A product is never truly finished. We design for the future, building flexible frameworks that grow as your user base and business goals expand."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Usability',
        tag: 'Frictionless',
        desc: 'Obsessing over the "Job to be Done" to ensure users can achieve their goals with the least amount of effort possible.'
      },
      {
        title: 'Viability',
        tag: 'Business-Ready',
        desc: 'Ensuring that every design decision supports the bottom line and aligns with your long-term commercial objectives.'
      },
      {
        title: 'Scalability',
        tag: 'System-First',
        desc: 'Building a modular architecture of components that allows your product to scale from one feature to one hundred.'
      }
    ]
  },
  'user-research': {
    // 1. Hero Section Data
    title: 'User Research',
    subtitle: 'Observe. Analyze. Understand.',
    description: 'We eliminate guesswork by gathering deep insights into how your users think, feel, and behave in the real world.',
    videoSrc: '/videos/user-research.mp4',
    poster: '/images/research-poster.jpg',

    // 2. Overview Section Data
    details: 'User Research is the pursuit of truth. We utilize a mix of qualitative and quantitative methods to bridge the gap between what users say they do and what they actually do, ensuring your product solves real problems.',
    primaryStack: 'Ethnography • Usability Testing • Analytics • Personas',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Qualitative Interviews',
        desc: 'One-on-one sessions that dive deep into user motivations, mental models, and emotional drivers.'
      },
      {
        name: 'Quantitative Surveys',
        desc: 'Gathering broad data sets to validate trends and ensure your product decisions are statistically sound.'
      },
      {
        name: 'Persona Development',
        desc: 'Creating archetypal users based on real data to help your team maintain empathy and focus throughout development.'
      },
      {
        name: 'Competitive Benchmarking',
        desc: 'Analyzing how users interact with rival products to identify friction points and areas for competitive advantage.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Data Over Opinion',
      title: 'Uncovering the',
      titleStroke: 'Truth',
      sidebar: "The most expensive mistake a business can make is building a product based on an assumption. We find the facts so you don't have to guess."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Objectivity',
        tag: 'Unbiased',
        desc: 'Approaching every study without preconceived notions to ensure the findings are honest and actionable.'
      },
      {
        title: 'Actionability',
        tag: 'Insight-Led',
        desc: 'Translating complex data into clear, prioritized recommendations that your design and engineering teams can use immediately.'
      },
      {
        title: 'Empathy',
        tag: 'Human-First',
        desc: 'Building a shared understanding of the user’s world across your entire organization to drive better decision-making.'
      }
    ]
  },
  'machine-learning': {
    // 1. Hero Section Data
    title: 'Machine Learning',
    subtitle: 'Predictive. Intelligent. Automated.',
    description: 'We build self-learning systems that transform your raw data into a competitive advantage and automated decision-making engine.',
    videoSrc: '/videos/machine-learning.mp4',
    poster: '/images/ml-poster.jpg',

    // 2. Overview Section Data
    details: 'Machine Learning is the key to unlocking the hidden patterns in your business data. From predictive analytics to natural language processing, we develop custom models that learn from experience, allowing your product to become smarter with every interaction.',
    primaryStack: 'Python • PyTorch • TensorFlow • Scikit-Learn • AWS SageMaker',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Predictive Analytics',
        desc: 'Developing algorithms that forecast trends, user behavior, and market shifts with high statistical accuracy.'
      },
      {
        name: 'NLP & LLMs',
        desc: 'Implementing Large Language Models to process, understand, and generate human-like text for automation and insights.'
      },
      {
        name: 'Computer Vision',
        desc: 'Training models to identify patterns, objects, and anomalies in visual data for automated monitoring and analysis.'
      },
      {
        name: 'MLOps',
        desc: 'Building the infrastructure to deploy, monitor, and retrain models at scale, ensuring they remain accurate over time.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Algorithmic Excellence',
      title: 'Decisions through',
      titleStroke: 'Intelligence',
      sidebar: "Data is the new oil, but intelligence is the refinery. We help you move beyond simple analytics into the era of autonomous business logic."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Accuracy',
        tag: 'Validated',
        desc: 'Rigorous cross-validation and testing to ensure your models provide reliable results in real-world scenarios.'
      },
      {
        title: 'Efficiency',
        tag: 'Low Latency',
        desc: 'Optimizing model inference so your AI features respond in milliseconds, not seconds, maintaining a premium user experience.'
      },
      {
        title: 'Ethics',
        tag: 'Transparent',
        desc: 'Prioritizing explainable AI and bias detection to ensure your automated decisions are fair, compliant, and trustworthy.'
      }
    ]
  },
  'data-analytics': {
    // 1. Hero Section Data
    title: 'Data Analytics',
    subtitle: 'Insightful. Precise. Actionable.',
    description: 'We turn complex data streams into clear visual narratives, empowering your team to make decisions based on evidence, not intuition.',
    videoSrc: '/videos/data-analytics.mp4',
    poster: '/images/analytics-poster.jpg',

    // 2. Overview Section Data
    details: 'Data is only valuable if it is understood. We build custom analytics pipelines and interactive dashboards that reveal the "What," the "How," and most importantly, the "Why" behind your business performance metrics.',
    primaryStack: 'SQL • Tableau • PowerBI • BigQuery • Google Analytics 4',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Custom Dashboards',
        desc: 'Building high-fidelity, real-time visual interfaces that track your North Star metrics at a single glance.'
      },
      {
        name: 'Behavioral Tracking',
        desc: 'Implementing advanced event tracking to understand exactly where users drop off and where they find the most value.'
      },
      {
        name: 'Data Warehousing',
        desc: 'Consolidating fragmented data from marketing, sales, and product into a single, clean source of truth.'
      },
      {
        name: 'Statistical Modeling',
        desc: 'Applying regression analysis and significance testing to ensure your business growth is based on real trends.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'The Intelligence Layer',
      title: 'Clarity through',
      titleStroke: 'Visualization',
      sidebar: "Information is a commodity, but insight is a competitive advantage. We provide the lens through which you can see your business clearly."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Precision',
        tag: 'Clean Data',
        desc: 'Rigorous ETL processes that eliminate duplicates and errors, ensuring your reports are always 100% accurate.'
      },
      {
        title: 'Velocity',
        tag: 'Real-Time',
        desc: 'Architecting pipelines that deliver insights in minutes, allowing you to react to market shifts as they happen.'
      },
      {
        title: 'Discovery',
        tag: 'Hidden Trends',
        desc: 'Going beyond basic reporting to uncover non-obvious correlations that drive true innovation and revenue.'
      }
    ]
  },
  'generative-ai': {
    // 1. Hero Section Data
    title: 'Generative AI',
    subtitle: 'Autonomous. Creative. Limitless.',
    description: 'We integrate state-of-the-art generative models into your workflow to automate content creation, enhance search, and build intelligent agents.',
    videoSrc: '/videos/generative-ai.mp4',
    poster: '/images/gen-ai-poster.jpg',

    // 2. Overview Section Data
    details: 'Generative AI is redefining what software can do. We specialize in fine-tuning foundational models and implementing Retrieval-Augmented Generation (RAG) to build systems that understand your unique business context and generate high-value output.',
    primaryStack: 'OpenAI • LangChain • Vector DBs • Anthropic • Stable Diffusion',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'LLM Integration',
        desc: 'Embedding GPT-4, Claude, or Gemini into your products to power intelligent chatbots, summarizers, and reasoning engines.'
      },
      {
        name: 'RAG Architecture',
        desc: 'Building "Knowledge Bases" that allow AI to answer questions based on your private company data with zero hallucinations.'
      },
      {
        name: 'AI Content Pipelines',
        desc: 'Automating the generation of high-quality images, text, and code to accelerate creative production and marketing.'
      },
      {
        name: 'Custom Fine-Tuning',
        desc: 'Training open-source models (like Llama) on your specific datasets to achieve domain-specific expertise and lower latency.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Augmented Intelligence',
      title: 'Amplifying Human',
      titleStroke: 'Creativity',
      sidebar: "AI shouldn't replace the creator; it should empower them. We build tools that handle the heavy lifting, leaving the strategy and vision to you."
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Reliability',
        tag: 'Hallucination-Free',
        desc: 'Implementing strict guardrails and verification layers to ensure AI outputs are accurate, safe, and brand-aligned.'
      },
      {
        title: 'Privacy',
        tag: 'Secure Data',
        desc: 'Ensuring your proprietary data never leaks into public training sets through local deployments and VPC architectures.'
      },
      {
        title: 'User Agency',
        tag: 'Intuitive UX',
        desc: 'Designing AI interfaces that give users control, making the "AI magic" feel predictable and helpful rather than overwhelming.'
      }
    ]
  },
  'big-data': {
    // 1. Hero Section Data
    title: 'Big Data',
    subtitle: 'High-Volume. Velocity. Variety.',
    description: 'We design structured data pipelines built to process high-volume business datasets with speed and accuracy.',
    videoSrc: '/videos/big-data-nodes.mp4',
    poster: '/images/bigdata-poster.jpg',

    // 2. Overview Section Data
    details: 'Working with growing datasets requires organized ingestion, transformation, and storage. We build practical data pipelines that turn scattered logs and operational records into structured insights.',
    primaryStack: 'Python • PostgreSQL • Apache Kafka • Cloud Storage',

    // 3. Bento Grid / Features Section Data
    features: [
      {
        name: 'Structured Processing',
        desc: 'Building modular batch and stream processing jobs to keep large operational datasets organized.'
      },
      {
        name: 'Event Streaming',
        desc: 'Implementing message queues and streaming connectors to process application events reliably.'
      },
      {
        name: 'Data Warehousing',
        desc: 'Organizing analytics-ready schemas and storage layers tailored for reporting and dashboards.'
      },
      {
        name: 'ETL Pipelines',
        desc: 'Building automated Extract, Transform, and Load workflows that clean and prepare data for analytics.'
      }
    ],

    // 4. Premium Philosophy Header Data
    philosophy: {
      tag: 'Scalable Foundations',
      title: 'Structured Data',
      titleStroke: 'Pipelines',
      sidebar: 'Clean data infrastructure prevents reporting bottlenecks and gives teams dependable visibility as operations grow.'
    },

    // 5. Strategic Pillars Section Data
    pillars: [
      {
        title: 'Throughput',
        tag: 'Efficient Flow',
        desc: 'Optimizing ingestion and query indexing so dashboards and batch tasks remain responsive.'
      },
      {
        title: 'Integrity',
        tag: 'Fault-Tolerant',
        desc: 'Architecting distributed systems that can survive hardware failures without interrupting the data flow.'
      },
      {
        title: 'Governance',
        tag: 'Compliant',
        desc: 'Implementing strict data lineage and security protocols to ensure your massive datasets remain safe and auditable.'
      }
    ]
  },
  'website-development': {
    title: 'Website Development',
    subtitle: 'Modern. Responsive. Conversion-Ready.',
    description:
      'Xortican Technologies designs and develops business websites, corporate portals, dynamic CMS platforms, and tailored web modules built for credibility, fast loading, and lead generation.',
    details:
      'Xortican Techlogic engineers fast, accessible, and responsive websites tailored to your brand and business goals—from high-converting corporate sites to dynamic content-managed platforms that your team can update effortlessly.',
    primaryStack: 'React • Next.js • Tailwind CSS • Node.js',
    features: [
      {
        name: 'Business & Corporate Websites',
        desc: 'Authoritative, brand-aligned digital presences designed to build trust and generate qualified leads.',
      },
      {
        name: 'Dynamic Websites',
        desc: 'Database-backed and CMS-powered platforms that let your team update pages, blogs, and listings effortlessly.',
      },
      {
        name: 'Responsive Multi-Screen Build',
        desc: 'Fluid layouts engineered and tested across mobile, tablet, laptop, and desktop viewports.',
      },
      {
        name: 'Custom Web Applications',
        desc: 'Tailored interactive tools and client-facing web modules integrated seamlessly into your site.',
      },
    ],
    philosophy: {
      tag: 'Core Philosophy',
      title: 'Built for',
      titleStroke: 'Growth',
      sidebar:
        'Your website is your primary digital storefront. We engineer clean, fast, and scalable sites that turn visitors into customers.',
    },
    pillars: [
      {
        title: 'Clarity',
        tag: 'Brand First',
        desc: 'Structured messaging and intuitive navigation that guide visitors effortlessly to your core offerings.',
      },
      {
        title: 'Speed',
        tag: 'Fast Loading',
        desc: 'Optimized assets, clean code splitting, and modern bundling for instant first impressions.',
      },
      {
        title: 'Reliability',
        tag: 'Production Ready',
        desc: 'Clean semantic markup, cross-browser compatibility, and rock-solid cloud hosting readiness.',
      },
    ],
  },
  'e-commerce-development': {
    title: 'E-Commerce Development',
    subtitle: 'High-Converting. Secure. Scalable.',
    description:
      'We build custom online stores featuring fast product discovery, persistent shopping carts, verified Razorpay/Stripe/UPI payment integration, and centralized inventory & order management.',
    details:
      'We build fast, trustworthy e-commerce storefronts with intuitive product filtering, mobile-friendly checkout flows, automated order notifications, and real-time stock synchronization.',
    primaryStack: 'React • Next.js • Node.js • Stripe / Razorpay • PostgreSQL',
    features: [
      {
        name: 'Custom Online Stores',
        desc: 'Tailored product catalogs, smart search, category filtering, and mobile-first storefront layouts.',
      },
      {
        name: 'Shopping Cart & Checkout',
        desc: 'Persistent carts, promo codes, shipping calculators, and streamlined multi-step or one-page checkout.',
      },
      {
        name: 'Payment Gateway Integration',
        desc: 'Secure integration with Razorpay, Stripe, UPI, cards, and international payment providers.',
      },
      {
        name: 'Inventory Management',
        desc: 'Centralized SKU tracking, low-stock alerts, order status workflows, and fulfillment dashboards.',
      },
    ],
    philosophy: {
      tag: 'Commerce Engineering',
      title: 'Designed to',
      titleStroke: 'Convert',
      sidebar:
        'Every extra second or confusing step at checkout costs sales. We engineer smooth, secure shopping experiences that maximize revenue.',
    },
    pillars: [
      {
        title: 'Security',
        tag: 'PCI-Aligned',
        desc: 'Encrypted checkout flows, tokenized payments, and verified webhook handling for safe transactions.',
      },
      {
        title: 'Scalability',
        tag: 'Peak Ready',
        desc: 'Built to handle promotional traffic increases smoothly without checkout slowdowns or inventory conflicts.',
      },
      {
        title: 'Usability',
        tag: 'Frictionless',
        desc: 'Fast product filtering, clear pricing, and responsive mobile checkout experiences.',
      },
    ],
  },
  'custom-web-applications': {
    title: 'Custom Web Applications',
    subtitle: 'Bespoke. Modular. Role-Based.',
    description:
      'We engineer custom business portals, interactive KPI dashboards, CRM & ERP admin panels, Healthcare and School management software, and automated workflow applications tailored to your exact operations.',
    details:
      'From Institute CRM & ERP admin panels to multi-tenant B2B portals, Xortican Techlogic designs and builds custom web applications that centralize data, automate repetitive tasks, and empower teams.',
    primaryStack: 'React • TypeScript • Node.js • PostgreSQL • MongoDB',
    features: [
      {
        name: 'Business & Client Portals',
        desc: 'Dedicated login portals with role-based access control for customers, partners, students, or staff.',
      },
      {
        name: 'Interactive Dashboards',
        desc: 'Real-time KPI cards, visual charts, and filterable data tables for instant operational clarity.',
      },
      {
        name: 'CRM & ERP Systems',
        desc: 'Custom pipelines for leads, admissions, billing, attendance, and institutional operations.',
      },
      {
        name: 'Workflow Automation',
        desc: 'Automated approvals, notifications, report exports, and third-party API integrations.',
      },
    ],
    philosophy: {
      tag: 'Operational Leverage',
      title: 'Tailored to',
      titleStroke: 'Your Workflow',
      sidebar:
        'Off-the-shelf tools rarely match real operations. Custom web applications adapt to your exact business logic and scale with your team.',
    },
    pillars: [
      {
        title: 'Access Control',
        tag: 'Role-Based',
        desc: 'Granular permissions ensuring admins, staff, and end users only see and act on authorized data.',
      },
      {
        title: 'Maintainability',
        tag: 'Clean Code',
        desc: 'Modular component and API architecture designed for easy feature additions over time.',
      },
      {
        title: 'Data Integrity',
        tag: 'Structured',
        desc: 'Validated inputs, reliable database schemas, and auditable operational logs.',
      },
    ],
  },
  'seo-and-website-optimization': {
    title: 'SEO & Website Optimization',
    subtitle: 'Fast. Discoverable. High-Ranking.',
    description:
      'We strengthen your website’s technical SEO, Core Web Vitals speed, structured metadata, and mobile loading performance so qualified clients find your business faster in search results.',
    details:
      'We audit and optimize every technical layer of your website—from semantic HTML, structured metadata, and sitemaps to Core Web Vitals, bundle size reduction, and image compression.',
    primaryStack: 'Technical SEO • Core Web Vitals • Lighthouse • Schema.org',
    features: [
      {
        name: 'Technical SEO Foundations',
        desc: 'Clean URL structures, canonical tags, XML sitemaps, robots directives, and structured JSON-LD schema.',
      },
      {
        name: 'Website Speed & Core Web Vitals',
        desc: 'Improving LCP, INP, and CLS through code splitting, caching, and render-blocking elimination.',
      },
      {
        name: 'Performance Optimization',
        desc: 'Image compression, lazy loading, font optimization, and efficient asset delivery.',
      },
      {
        name: 'Search Visibility Audits',
        desc: 'Metadata tuning, heading hierarchy checks, and crawlability improvements for higher organic reach.',
      },
    ],
    philosophy: {
      tag: 'Measurable Performance',
      title: 'Engineered for',
      titleStroke: 'Visibility',
      sidebar:
        'Great products deserve to be discovered. Fast load times and clean technical SEO turn organic search into a dependable growth channel.',
    },
    pillars: [
      {
        title: 'Crawlability',
        tag: 'Index Ready',
        desc: 'Structured headings, semantic tags, and clean internal linking for search engine bots.',
      },
      {
        title: 'Efficiency',
        tag: 'Lean Payloads',
        desc: 'Smaller JavaScript and media footprints that load smoothly even on mobile networks.',
      },
      {
        title: 'Conversion Lift',
        tag: 'Better UX',
        desc: 'Faster pages directly lower bounce rates and improve user engagement across devices.',
      },
    ],
  },
  'website-maintenance': {
    title: 'Website Maintenance',
    subtitle: 'Protected. Updated. Always Online.',
    description:
      'Keep your website secure, fast, and up to date with Xortican’s ongoing technical care—covering routine package updates, SSL & security checks, automated cloud backups, and responsive bug fixes.',
    details:
      'Your website requires continuous care after launch. Our maintenance service provides proactive security patching, dependency updates, scheduled cloud backups, uptime monitoring, and fast bug resolution.',
    primaryStack: 'Monitoring • Automated Backups • Security Audits • SLA Support',
    features: [
      {
        name: 'Website & Content Updates',
        desc: 'Timely feature enhancements, banner updates, dependency upgrades, and layout refinements.',
      },
      {
        name: 'Security & Hardening',
        desc: 'SSL checks, vulnerability patching, dependency audits, and proactive threat mitigation.',
      },
      {
        name: 'Automated Backups',
        desc: 'Scheduled off-site database and file backups with tested point-in-time recovery.',
      },
      {
        name: 'Bug Fixes & Ongoing Support',
        desc: 'Rapid troubleshooting for UI glitches, broken links, form issues, and browser updates.',
      },
    ],
    philosophy: {
      tag: 'Peace of Mind',
      title: 'Always',
      titleStroke: 'Dependable',
      sidebar:
        'Preventive maintenance eliminates costly downtime and protects your business reputation before issues affect your customers.',
    },
    pillars: [
      {
        title: 'Proactive Care',
        tag: 'Preventive',
        desc: 'Scheduled health checks and dependency updates catch issues early.',
      },
      {
        title: 'Resilience',
        tag: 'Backup Ready',
        desc: 'Verified backups ensure your business data can be restored cleanly at any time.',
      },
      {
        title: 'Responsiveness',
        tag: 'Dedicated Team',
        desc: 'Direct engineering support whenever you need fixes, changes, or guidance.',
      },
    ],
  },
};