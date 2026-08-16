export type SkillNode = {
  name: string;
  description: string;
  resources?: { title: string; url: string }[];
  children?: SkillNode[];
};

export type Roadmap = {
  id: string;
  title: string;
  tagline: string;
  category: 'Development' | 'Operations' | 'Data' | 'Design' | 'Security' | 'Quality';
  icon: string;
  color: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estWeeks: string;
  description: string;
  tree: SkillNode;
};

export const roadmaps: Roadmap[] = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    tagline: 'Build fast, accessible user interfaces for the web',
    category: 'Development',
    icon: '🎨',
    color: '#0ea5e9',
    difficulty: 'Beginner',
    estWeeks: '20–28',
    description:
      'Frontend developers craft the parts of a website users interact with directly. You will learn HTML, CSS, JavaScript, modern frameworks, performance optimization, and accessibility.',
    tree: {
      name: 'Internet & Web Basics',
      description: 'How browsers, DNS, HTTP, and hosting work.',
      children: [
        {
          name: 'HTML & Semantic Markup',
          description: 'Structure content with semantic elements.',
          resources: [
            { title: 'MDN HTML Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
            { title: 'web.dev HTML', url: 'https://web.dev/learn/html' },
          ],
          children: [
            {
              name: 'CSS Fundamentals',
              description: 'Selectors, the box model, specificity, and layout.',
              resources: [
                { title: 'MDN CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
                { title: 'CSS Tricks Almanac', url: 'https://css-tricks.com/almanac/' },
              ],
              children: [
                {
                  name: 'Flexbox & Grid',
                  description: 'Modern responsive layout systems.',
                  resources: [
                    { title: 'CSS Flexbox (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout' },
                    { title: 'CSS Grid (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout' },
                  ],
                },
                {
                  name: 'Responsive Design',
                  description: 'Mobile-first layouts, media queries, fluid typography.',
                  resources: [{ title: 'Responsive Web Design (web.dev)', url: 'https://web.dev/learn/design' }],
                },
              ],
            },
          ],
        },
        {
          name: 'JavaScript Essentials',
          description: 'Variables, types, functions, DOM, events, async.',
          resources: [
            { title: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
            { title: 'javascript.info', url: 'https://javascript.info' },
          ],
          children: [
            {
              name: 'ES6+ & Modules',
              description: 'Arrow functions, destructuring, promises, async/await, imports.',
            },
            {
              name: 'DOM Manipulation & Events',
              description: 'Query elements, handle clicks, build UI without a framework.',
            },
            {
              name: 'Fetch & APIs',
              description: 'Call REST endpoints, handle errors, work with JSON.',
              children: [
                {
                  name: 'TypeScript',
                  description: 'Add static types for safer, scalable code.',
                  resources: [{ title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' }],
                },
              ],
            },
          ],
        },
        {
          name: 'Version Control (Git)',
          description: 'Track changes, branch, merge, and collaborate on GitHub.',
          resources: [{ title: 'Pro Git Book', url: 'https://git-scm.com/book' }],
        },
        {
          name: 'Frontend Framework',
          description: 'Build component-based UIs.',
          children: [
            {
              name: 'React',
              description: 'Components, hooks, state, effects.',
              resources: [
                { title: 'React Docs', url: 'https://react.dev' },
                { title: 'Epic React', url: 'https://epicreact.dev' },
              ],
              children: [
                { name: 'State Management', description: 'Context, Zustand, Redux Toolkit.' },
                { name: 'Routing', description: 'React Router, file-based routing.' },
                { name: 'Data Fetching', description: 'React Query, SWR, server actions.' },
              ],
            },
            { name: 'Vue', description: 'Composition API, Pinia, Vue Router.' },
            { name: 'Svelte', description: 'Compile-time reactivity, SvelteKit.' },
          ],
        },
        {
          name: 'Build Tools',
          description: 'Vite, Webpack, esbuild, bundling and HMR.',
        },
        {
          name: 'CSS Frameworks',
          description: 'Tailwind CSS, utility-first styling.',
          resources: [{ title: 'Tailwind Docs', url: 'https://tailwindcss.com/docs' }],
        },
        {
          name: 'Performance & Web Vitals',
          description: 'Core Web Vitals, code splitting, lazy loading, caching.',
          resources: [{ title: 'web.dev Performance', url: 'https://web.dev/learn/performance' }],
        },
        {
          name: 'Accessibility (a11y)',
          description: 'ARIA, keyboard nav, screen readers, contrast.',
          resources: [{ title: 'WAI-ARIA', url: 'https://www.w3.org/WAI/standards-guidelines/aria/' }],
        },
        {
          name: 'Testing',
          description: 'Vitest, Jest, Testing Library, Playwright.',
        },
        {
          name: 'Deployment',
          description: 'Vercel, Netlify, Cloudflare Pages, CI/CD.',
        },
      ],
    },
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    tagline: 'Design APIs, services, and the data layer behind applications',
    category: 'Development',
    icon: '⚙️',
    color: '#16a34a',
    difficulty: 'Intermediate',
    estWeeks: '24–32',
    description:
      'Backend developers build the server side: APIs, databases, authentication, caching, queues, and infrastructure that power applications at scale.',
    tree: {
      name: 'Programming Language',
      description: 'Pick one backend language and go deep: Node.js, Python, Go, Java, or Rust.',
      children: [
        {
          name: 'Internet Fundamentals',
          description: 'HTTP, TCP/IP, DNS, ports, TLS.',
        },
        {
          name: 'Relational Databases',
          description: 'PostgreSQL or MySQL — schema design, joins, indexes, transactions.',
          resources: [{ title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com' }],
          children: [
            {
              name: 'SQL Mastery',
              description: 'Queries, aggregations, window functions, CTEs.',
            },
            {
              name: 'ORMs & Query Builders',
              description: 'Prisma, Drizzle, SQLAlchemy, Knex.',
            },
          ],
        },
        {
          name: 'NoSQL Databases',
          description: 'MongoDB, Redis, DynamoDB — when and how to use them.',
        },
        {
          name: 'API Design',
          description: 'REST conventions, status codes, versioning, pagination.',
          children: [
            { name: 'REST', description: 'Resource-oriented HTTP APIs.' },
            { name: 'GraphQL', description: 'Typed schemas, resolvers, subscriptions.' },
            { name: 'gRPC / Protobuf', description: 'High-performance RPC for internal services.' },
          ],
        },
        {
          name: 'Authentication & Authorization',
          description: 'Sessions, JWT, OAuth2, OIDC, RBAC.',
          resources: [{ title: 'OWASP Auth Cheatsheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html' }],
        },
        {
          name: 'Caching',
          description: 'Redis, CDN caching, HTTP cache headers.',
        },
        {
          name: 'Message Queues',
          description: 'RabbitMQ, Kafka, SQS — async processing and event streams.',
        },
        {
          name: 'Web Security',
          description: 'OWASP Top 10, CORS, CSP, input validation, secrets.',
        },
        {
          name: 'Testing',
          description: 'Unit, integration, and contract tests for services.',
        },
        {
          name: 'CI/CD',
          description: 'GitHub Actions, pipelines, environments.',
        },
        {
          name: 'Observability',
          description: 'Structured logging, metrics, tracing (OpenTelemetry).',
        },
      ],
    },
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Developer',
    tagline: 'Own the entire stack from UI to database',
    category: 'Development',
    icon: '🧩',
    color: '#0284c7',
    difficulty: 'Intermediate',
    estWeeks: '28–40',
    description:
      'Full-stack developers combine frontend and backend skills to ship complete features end-to-end. This roadmap assumes you complete Frontend and Backend first, then adds integration skills.',
    tree: {
      name: 'Frontend + Backend Foundations',
      description: 'Complete the Frontend and Backend roadmaps first.',
      children: [
        {
          name: 'Full-Stack Frameworks',
          description: 'Next.js, Nuxt, SvelteKit, Remix — server rendering + API routes.',
          resources: [{ title: 'Next.js Learn', url: 'https://nextjs.org/learn' }],
        },
        {
          name: 'Database-Driven UI',
          description: 'Server components, server actions, optimistic updates.',
        },
        {
          name: 'Auth Integration',
          description: 'Sign-in flows, session cookies, protected routes, RBAC in UI.',
        },
        {
          name: 'File Uploads & Storage',
          description: 'S3-compatible storage, signed URLs, image processing.',
        },
        {
          name: 'Realtime',
          description: 'WebSockets, SSE, Supabase Realtime, presence.',
        },
        {
          name: 'Payments',
          description: 'Stripe Checkout, webhooks, subscriptions.',
        },
        {
          name: 'Email & Notifications',
          description: 'Transactional email, push notifications, in-app messaging.',
        },
        {
          name: 'Search',
          description: 'Full-text search, Algolia, Meilisearch, vector search.',
        },
        {
          name: 'Deployment & Scaling',
          description: 'Containers, serverless, autoscaling, zero-downtime deploys.',
        },
      ],
    },
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    tagline: 'Automate delivery and reliability across the software lifecycle',
    category: 'Operations',
    icon: '🔁',
    color: '#f97316',
    difficulty: 'Advanced',
    estWeeks: '24–36',
    description:
      'DevOps engineers bridge development and operations: CI/CD, infrastructure as code, containers, observability, and reliability engineering.',
    tree: {
      name: 'Linux & Shell',
      description: 'Filesystem, permissions, bash scripting, systemd.',
      resources: [{ title: 'The Linux Command Line', url: 'https://linuxcommand.org/tlcl.php' }],
      children: [
        {
          name: 'Networking',
          description: 'TCP/IP, DNS, load balancers, firewalls, VPNs.',
        },
        {
          name: 'Version Control & Git Workflows',
          description: 'Branching strategies, PR reviews, Git hooks.',
        },
        {
          name: 'CI/CD',
          description: 'GitHub Actions, GitLab CI, Jenkins — build, test, deploy.',
          children: [
            { name: 'Pipelines as Code', description: 'YAML pipelines, matrix builds, caching.' },
            { name: 'Artifact Management', description: 'Registries, semantic versioning, SBOMs.' },
          ],
        },
        {
          name: 'Containers',
          description: 'Docker images, multi-stage builds, runtime flags.',
          resources: [{ title: 'Docker Docs', url: 'https://docs.docker.com' }],
          children: [
            {
              name: 'Orchestration',
              description: 'Kubernetes — pods, deployments, services, ingress.',
              resources: [{ title: 'Kubernetes Docs', url: 'https://kubernetes.io/docs/home/' }],
            },
          ],
        },
        {
          name: 'Infrastructure as Code',
          description: 'Terraform, Pulumi, OpenTofu — declarative cloud resources.',
        },
        {
          name: 'Configuration Management',
          description: 'Ansible, Chef, Puppet — manage server state.',
        },
        {
          name: 'Cloud Providers',
          description: 'AWS, GCP, Azure — compute, storage, networking, IAM.',
        },
        {
          name: 'Observability',
          description: 'Prometheus, Grafana, Loki, OpenTelemetry, alerting.',
        },
        {
          name: 'Site Reliability',
          description: 'SLOs/SLIs, error budgets, incident response, postmortems.',
        },
        {
          name: 'Security & Hardening',
          description: 'Secret management, image scanning, least-privilege IAM.',
        },
      ],
    },
  },
  {
    id: 'data-science',
    title: 'Data Scientist',
    tagline: 'Extract insight and build models from data',
    category: 'Data',
    icon: '📊',
    color: '#9333ea',
    difficulty: 'Advanced',
    estWeeks: '32–44',
    description:
      'Data scientists combine statistics, programming, and domain knowledge to analyze data, build predictive models, and communicate insights.',
    tree: {
      name: 'Python Programming',
      description: 'Python is the lingua franca of data science.',
      resources: [{ title: 'Python Tutorial (official)', url: 'https://docs.python.org/3/tutorial/' }],
      children: [
        {
          name: 'Math & Statistics',
          description: 'Linear algebra, calculus, probability, hypothesis testing.',
          resources: [{ title: 'Khan Academy Statistics', url: 'https://www.khanacademy.org/math/statistics-probability' }],
        },
        {
          name: 'Data Manipulation',
          description: 'NumPy, pandas — cleaning, transforming, aggregating.',
          resources: [{ title: 'pandas Docs', url: 'https://pandas.pydata.org/docs/' }],
        },
        {
          name: 'Data Visualization',
          description: 'Matplotlib, seaborn, Plotly — exploratory and explanatory charts.',
        },
        {
          name: 'SQL for Analytics',
          description: 'Window functions, CTEs, query optimization.',
        },
        {
          name: 'Machine Learning',
          description: 'scikit-learn — regression, classification, clustering.',
          resources: [{ title: 'scikit-learn Tutorials', url: 'https://scikit-learn.org/stable/tutorial/index.html' }],
          children: [
            { name: 'Model Evaluation', description: 'Cross-validation, metrics, overfitting.' },
            { name: 'Feature Engineering', description: 'Encoding, scaling, selection.' },
            {
              name: 'Deep Learning',
              description: 'PyTorch or TensorFlow — neural networks.',
              children: [
                { name: 'Computer Vision', description: 'CNNs, transfer learning, segmentation.' },
                { name: 'NLP', description: 'Transformers, embeddings, LLMs.' },
              ],
            },
          ],
        },
        {
          name: 'MLOps',
          description: 'Model registries, experiment tracking, serving, monitoring.',
        },
        {
          name: 'Communication',
          description: 'Storytelling with data, stakeholder reports, dashboards.',
        },
      ],
    },
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    tagline: 'Build the pipelines that move and transform data at scale',
    category: 'Data',
    icon: '🛠️',
    color: '#0891b2',
    difficulty: 'Advanced',
    estWeeks: '24–34',
    description:
      'Data engineers design and operate the infrastructure that collects, stores, and transforms data for analytics and ML.',
    tree: {
      name: 'Programming',
      description: 'Python and SQL are essential; Scala/Java for big data.',
      children: [
        {
          name: 'Databases & Warehouses',
          description: 'PostgreSQL, Snowflake, BigQuery, Redshift.',
        },
        {
          name: 'Batch Processing',
          description: 'Spark, Hadoop, MapReduce — large-scale transforms.',
        },
        {
          name: 'Stream Processing',
          description: 'Kafka, Flink, Spark Streaming — real-time pipelines.',
        },
        {
          name: 'Orchestration',
          description: 'Airflow, Dagster, Prefect — schedule and monitor DAGs.',
        },
        {
          name: 'Data Modeling',
          description: 'Star/snowflake schemas, slowly changing dimensions, lakehouse.',
        },
        {
          name: 'Data Quality',
          description: 'Great Expectations, dbt tests, schema enforcement.',
        },
        {
          name: 'Cloud Data Platforms',
          description: 'AWS/GCP/Azure managed data services.',
        },
        {
          name: 'Infrastructure as Code',
          description: 'Terraform for reproducible data infra.',
        },
      ],
    },
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    tagline: 'Build applications powered by large language models',
    category: 'Data',
    icon: '🤖',
    color: '#7c3aed',
    difficulty: 'Advanced',
    estWeeks: '20–30',
    description:
      'AI engineers integrate foundation models into products: RAG, agents, evaluation, and production deployment.',
    tree: {
      name: 'Software Engineering Basics',
      description: 'Python, APIs, Git, and web fundamentals.',
      children: [
        {
          name: 'Machine Learning Foundations',
          description: 'Supervised/unsupervised learning, embeddings, evaluation.',
        },
        {
          name: 'Deep Learning Essentials',
          description: 'Neural networks, transformers, attention.',
        },
        {
          name: 'LLM APIs',
          description: 'Prompting, chat completions, function calling, streaming.',
        },
        {
          name: 'RAG',
          description: 'Embeddings, vector stores, retrieval, reranking, citations.',
          resources: [{ title: 'LangChain Docs', url: 'https://python.langchain.com/docs/' }],
        },
        {
          name: 'Agents & Tools',
          description: 'Tool use, planning, multi-agent orchestration.',
        },
        {
          name: 'Fine-tuning',
          description: 'LoRA, QLoRA, instruction tuning, evaluation.',
        },
        {
          name: 'Evaluation & Guardrails',
          description: 'Offline evals, human review, safety filters, observability.',
        },
        {
          name: 'Deployment',
          description: 'Serving frameworks, autoscaling, cost optimization.',
        },
      ],
    },
  },
  {
    id: 'security',
    title: 'Cybersecurity Specialist',
    tagline: 'Defend systems and find vulnerabilities before attackers do',
    category: 'Security',
    icon: '🛡️',
    color: '#dc2626',
    difficulty: 'Advanced',
    estWeeks: '28–40',
    description:
      'Cybersecurity specialists protect networks, applications, and data. This roadmap covers both defensive (blue team) and offensive (red team) paths.',
    tree: {
      name: 'IT & Networking Fundamentals',
      description: 'OS, hardware, TCP/IP, ports, routing.',
      children: [
        {
          name: 'Linux & Windows Internals',
          description: 'Processes, permissions, logging, hardening.',
        },
        {
          name: 'Cryptography',
          description: 'Symmetric/asymmetric, hashing, PKI, TLS.',
        },
        {
          name: 'Web Application Security',
          description: 'OWASP Top 10, injection, auth flaws, XSS.',
          resources: [{ title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' }],
        },
        {
          name: 'Network Security',
          description: 'Firewalls, IDS/IPS, VPNs, segmentation.',
        },
        {
          name: 'Threat Modeling',
          description: 'STRIDE, attack trees, risk prioritization.',
        },
        {
          name: 'Blue Team',
          description: 'SIEM, detection engineering, IR, forensics.',
          children: [
            { name: 'SIEM & Detection', description: 'Splunk, Elastic, Sigma rules.' },
            { name: 'Incident Response', description: 'Containment, eradication, lessons learned.' },
          ],
        },
        {
          name: 'Red Team',
          description: 'Recon, exploitation, post-exploitation, reporting.',
          children: [
            { name: 'Penetration Testing', description: 'Methodology, scoping, exploitation.' },
            { name: 'Exploit Development', description: 'Buffer overflows, ROP, web exploits.' },
          ],
        },
        {
          name: 'Cloud Security',
          description: 'IAM, network controls, CSPM, shared responsibility.',
        },
        {
          name: 'Certifications',
          description: 'Security+, CySA+, OSCP, CISSP — choose by path.',
        },
      ],
    },
  },
  {
    id: 'cloud',
    title: 'Cloud Engineer',
    tagline: 'Architect and operate applications on cloud platforms',
    category: 'Operations',
    icon: '☁️',
    color: '#0284c7',
    difficulty: 'Intermediate',
    estWeeks: '20–30',
    description:
      'Cloud engineers design, deploy, and manage workloads on AWS, Azure, or GCP — covering compute, storage, networking, and security.',
    tree: {
      name: 'Cloud Fundamentals',
      description: 'Shared responsibility, regions, availability zones, pricing.',
      children: [
        {
          name: 'Compute',
          description: 'VMs, containers, serverless functions.',
        },
        {
          name: 'Storage',
          description: 'Object, block, file storage and lifecycle policies.',
        },
        {
          name: 'Networking',
          description: 'VPCs, subnets, routing, load balancing, CDN.',
        },
        {
          name: 'Identity & Access',
          description: 'IAM, roles, policies, federation, MFA.',
        },
        {
          name: 'Databases',
          description: 'Managed relational, NoSQL, cache, warehouse.',
        },
        {
          name: 'Infrastructure as Code',
          description: 'Terraform, CloudFormation, Bicep.',
        },
        {
          name: 'CI/CD on Cloud',
          description: 'Pipelines, environments, blue/green deploys.',
        },
        {
          name: 'Monitoring & Cost',
          description: 'Metrics, alerts, budgets, FinOps.',
        },
        {
          name: 'Certifications',
          description: 'AWS SAA, Azure AZ-104, GCP PCA.',
        },
      ],
    },
  },
  {
    id: 'qa',
    title: 'QA Engineer',
    tagline: 'Ensure quality through automation and rigorous testing',
    category: 'Quality',
    icon: '✅',
    color: '#16a34a',
    difficulty: 'Beginner',
    estWeeks: '16–24',
    description:
      'QA engineers design test strategies, automate regression suites, and advocate for quality across the development lifecycle.',
    tree: {
      name: 'Testing Fundamentals',
      description: 'Test types, test design techniques, the testing pyramid.',
      children: [
        {
          name: 'Manual Testing',
          description: 'Test cases, exploratory testing, bug reporting.',
        },
        {
          name: 'Web Automation',
          description: 'Playwright, Cypress, Selenium — E2E suites.',
          resources: [{ title: 'Playwright Docs', url: 'https://playwright.dev' }],
        },
        {
          name: 'API Testing',
          description: 'REST Assured, Postman, schema validation.',
        },
        {
          name: 'Unit & Integration',
          description: 'Jest, Vitest, PyTest — developer tests.',
        },
        {
          name: 'Performance Testing',
          description: 'k6, JMeter, Locust — load and stress tests.',
        },
        {
          name: 'CI Integration',
          description: 'Run tests in pipelines, flaky test management.',
        },
        {
          name: 'Visual & Accessibility',
          description: 'Visual regression, axe-core, keyboard testing.',
        },
      ],
    },
  },
  {
    id: 'mobile',
    title: 'Mobile Developer',
    tagline: 'Build native and cross-platform mobile apps',
    category: 'Development',
    icon: '📱',
    color: '#0ea5e9',
    difficulty: 'Intermediate',
    estWeeks: '24–32',
    description:
      'Mobile developers build apps for iOS and Android — either native (Swift/Kotlin) or cross-platform (React Native, Flutter).',
    tree: {
      name: 'Choose a Platform',
      description: 'Native iOS, native Android, or cross-platform.',
      children: [
        {
          name: 'iOS Native',
          description: 'Swift, SwiftUI, UIKit, Xcode.',
          resources: [{ title: 'Swift Docs', url: 'https://www.swift.org/documentation/' }],
        },
        {
          name: 'Android Native',
          description: 'Kotlin, Jetpack Compose, Android Studio.',
          resources: [{ title: 'Android Developers', url: 'https://developer.android.com' }],
        },
        {
          name: 'Cross-Platform',
          description: 'React Native or Flutter — one codebase, two platforms.',
          children: [
            { name: 'React Native', description: 'Components, navigation, native modules.' },
            { name: 'Flutter', description: 'Dart, widgets, platform channels.' },
          ],
        },
        {
          name: 'Mobile UI/UX',
          description: 'Platform guidelines, gestures, safe areas, dark mode.',
        },
        {
          name: 'State & Data',
          description: 'Local storage, sync, offline-first, background tasks.',
        },
        {
          name: 'Networking & APIs',
          description: 'REST, GraphQL, auth, push notifications.',
        },
        {
          name: 'App Store Release',
          description: 'Signing, provisioning, store guidelines, review.',
        },
        {
          name: 'Testing & CI',
          description: 'Unit, snapshot, E2E on real devices, fastlane.',
        },
      ],
    },
  },
  {
    id: 'ux-design',
    title: 'UX/UI Designer',
    tagline: 'Design intuitive, beautiful product experiences',
    category: 'Design',
    icon: '✏️',
    color: '#db2777',
    difficulty: 'Beginner',
    estWeeks: '20–28',
    description:
      'UX/UI designers research users, structure information, and craft interfaces that are usable, accessible, and delightful.',
    tree: {
      name: 'Design Fundamentals',
      description: 'Color, typography, hierarchy, layout, spacing.',
      children: [
        {
          name: 'Design Tools',
          description: 'Figma — components, auto-layout, prototyping.',
          resources: [{ title: 'Figma Learn', url: 'https://help.figma.com/hc/en-us/categories/360002051613' }],
        },
        {
          name: 'User Research',
          description: 'Interviews, surveys, personas, journey maps.',
        },
        {
          name: 'Information Architecture',
          description: 'Sitemaps, navigation, content modeling.',
        },
        {
          name: 'Interaction Design',
          description: 'Flows, states, micro-interactions, feedback.',
        },
        {
          name: 'Usability & Accessibility',
          description: 'Heuristics, WCAG, inclusive design.',
        },
        {
          name: 'Prototyping & Testing',
          description: 'Low/high fidelity, usability testing, iteration.',
        },
        {
          name: 'Design Systems',
          description: 'Tokens, components, documentation, governance.',
        },
        {
          name: 'Handoff to Dev',
          description: 'Specs, assets, responsive behavior, QA.',
        },
      ],
    },
  },
];
