/*
 * Demonstration data for the NexTech Market homepage.
 * All products, descriptions, and prices are sample placeholders—not real listings.
 */

export const CATEGORIES = [
  {
    id: 'software',
    name: 'Software',
    description:
      'Desktop utilities, productivity suites, and cross-platform applications ready for immediate download.',
    sampleCount: '120+ sample items',
    icon: 'software',
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    description:
      'CLI utilities, API testing kits, debugging extensions, and workflow automation packages.',
    sampleCount: '95+ sample items',
    icon: 'tools',
  },
  {
    id: 'technology-products',
    name: 'Technology Products',
    description:
      'Cloud starter kits, AI prompt pipelines, hardware firmware packs, and IoT companion apps.',
    sampleCount: '60+ sample items',
    icon: 'tech',
  },
  {
    id: 'templates-resources',
    name: 'Templates & Digital Resources',
    description:
      'UI kits, React dashboards, landing page templates, icon sets, and technical documentation packs.',
    sampleCount: '180+ sample items',
    icon: 'templates',
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'demo-1',
    name: 'CodePulse API Studio',
    description:
      'Lightweight desktop client for testing REST & GraphQL endpoints with team environment sync.',
    category: 'Developer Tools',
    price: 29,
    badge: 'Demo Listing',
  },
  {
    id: 'demo-2',
    name: 'CloudDeploy Starter Kit',
    description:
      'Pre-configured container templates and CI/CD scripts for rapid full-stack app deployment.',
    category: 'Technology Products',
    price: 49,
    badge: 'Demo Listing',
  },
  {
    id: 'demo-3',
    name: 'PrismUI React Dashboard',
    description:
      'Clean, responsive admin dashboard template with 35+ reusable layouts and dark mode support.',
    category: 'Templates & Digital Resources',
    price: 39,
    badge: 'Demo Listing',
  },
  {
    id: 'demo-4',
    name: 'FocusFlow Note & Snippet App',
    description:
      'Offline-first markdown workspace for engineers to organize code snippets and architecture notes.',
    category: 'Software',
    price: 19,
    badge: 'Demo Listing',
  },
  {
    id: 'demo-5',
    name: 'SchemaForge SQL Visualizer',
    description:
      'Interactive database diagramming tool that exports clean migrations for SQLite and Postgres.',
    category: 'Developer Tools',
    price: 34,
    badge: 'Demo Listing',
  },
  {
    id: 'demo-6',
    name: 'LaunchKit SaaS Landing Pack',
    description:
      'Conversion-focused SaaS website templates, pricing tables, and vector tech illustrations.',
    category: 'Templates & Digital Resources',
    price: 24,
    badge: 'Demo Listing',
  },
];

export const MARKETPLACE_BENEFITS = [
  {
    id: 'curated',
    title: 'Curated Tech Quality',
    description:
      'Every software package, tool, and template is organized with clear documentation and version notes.',
  },
  {
    id: 'instant',
    title: 'Instant Digital Delivery',
    description:
      'Access your purchased downloads, license keys, and starter repositories immediately after checkout.',
  },
  {
    id: 'creators',
    title: 'Built for Creators & Teams',
    description:
      'Independent developers and studios can publish products, manage releases, and reach tech buyers.',
  },
  {
    id: 'transparent',
    title: 'Clear Licensing & Support',
    description:
      'Straightforward personal and commercial license tiers so you always know how a product can be used.',
  },
];
