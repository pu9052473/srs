// ============================================================
//  siteData.ts — Single Source of Truth for all site content
//  Update this file to change any text/data across the site.
// ============================================================

// ── Types ────────────────────────────────────────────────────

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: 'twitter' | 'linkedin' | 'github' | 'dribbble';
};

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'palette' | 'chart' | 'shield' | 'cloud' | 'mobile';
  tag: string;
  features: string[];
};

export type Stat = {
  label: string;
  value: string;
  suffix?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarInitial: string;
  avatarColor: string;
};

export type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  hours: string;
};

// ── Site Config ──────────────────────────────────────────────

export const siteConfig = {
  name: 'srs',
  tagline: "Engineering Tomorrow's Products",
  description:
    'We build scalable, high-performance digital products for startups and enterprises — from strategy to launch.',
  ctaLabel: 'Start a Project',
  ctaHref: '/contact',
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
  socialLinks: [
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  ] satisfies SocialLink[],
  footerTagline: 'Crafting world-class digital experiences with precision, speed, and elegance.',
  copyright: '© 2026 srs. All rights reserved.',
};

// ── Hero Section ─────────────────────────────────────────────

export const hero = {
  eyebrow: 'Full-Stack Digital Agency',
  headline: 'We Build Products',
  headlineAccent: 'That Scale.',
  subtext:
    'srs   partners with founders and product teams to design, engineer, and ship high-impact software — on time, every time.',
  primaryCta: { label: 'Get Started', href: '/contact' },
  secondaryCta: { label: 'Explore Services', href: '/services' },
  badge: 'Now accepting Q3 2026 projects',
};

// ── Services ─────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description:
      'Production-ready web applications built with modern stacks. From SPAs to server-rendered apps — we do it all.',
    icon: 'code',
    tag: 'Core',
    features: ['Next.js & React', 'TypeScript-first', 'REST & GraphQL APIs', 'CI/CD Pipelines'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description:
      'Pixel-perfect interfaces backed by deep user research. We design systems that feel intuitive and look stunning.',
    icon: 'palette',
    tag: 'Design',
    features: ['Design Systems', 'Figma Prototypes', 'Usability Testing', 'Motion Design'],
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    description:
      'Scalable, resilient Cloud architecture on AWS, GCP, and Azure. Infra-as-code with zero-downtime deployments.',
    icon: 'cloud',
    tag: 'DevOps',
    features: [
      'AWS / GCP / Azure',
      'Kubernetes & Docker',
      'IaC with Terraform',
      '99.99% Uptime SLA',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS and Android apps with native performance. Built with React Native and Expo.',
    icon: 'mobile',
    tag: 'Mobile',
    features: ['React Native & Expo', 'Push Notifications', 'Offline-first', 'App Store Launch'],
  },
  {
    id: 'analytics',
    title: 'Data & Analytics',
    description:
      'Transform raw data into actionable business insight with custom dashboards and data pipelines.',
    icon: 'chart',
    tag: 'Data',
    features: ['Custom Dashboards', 'ETL Pipelines', 'Real-time Analytics', 'BI Integration'],
  },
  {
    id: 'security',
    title: 'Security & Compliance',
    description:
      'SOC2, GDPR, HIPAA-ready solutions. We harden your product from day one so audits never slow you down.',
    icon: 'shield',
    tag: 'Security',
    features: ['Penetration Testing', 'GDPR / HIPAA', 'Auth & Identity', 'Vulnerability Scans'],
  },
];

// ── Stats ────────────────────────────────────────────────────

export const stats: Stat[] = [
  { label: 'Projects Shipped', value: '150', suffix: '+' },
  { label: 'Happy Clients', value: '80', suffix: '+' },
  { label: 'Engineers On-Call', value: '24', suffix: '/7' },
  { label: 'Years of Experience', value: '8', suffix: '+' },
];

// ── Testimonials ─────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'NovaPay',
    quote:
      'srs delivered our fintech platform 3 weeks ahead of schedule. The code quality was exceptional — their TypeScript conventions made onboarding new engineers a breeze.',
    avatarInitial: 'SC',
    avatarColor: 'bg-violet-500',
  },
  {
    id: 't2',
    name: 'Marcus Rivera',
    role: 'Head of Product',
    company: 'Launchly',
    quote:
      'Their UI/UX team completely reimagined our onboarding flow. User drop-off dropped by 42% in the first month. Simply outstanding.',
    avatarInitial: 'MR',
    avatarColor: 'bg-blue-500',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    role: 'Founder',
    company: 'Greenfield SaaS',
    quote:
      'From MVP to Series A in 14 months — srs was our secret weapon. Fast, precise, and genuinely invested in our success.',
    avatarInitial: 'PN',
    avatarColor: 'bg-emerald-500',
  },
  {
    id: 't4',
    name: 'David Kim',
    role: 'Engineering Manager',
    company: 'Orbis Logistics',
    quote:
      'The cloud migration they led saved us $180k per year. Zero downtime during cutover, and they documented everything meticulously.',
    avatarInitial: 'DK',
    avatarColor: 'bg-orange-500',
  },
];

// ── Contact Info ─────────────────────────────────────────────

export const contactInfo: ContactInfo = {
  email: 'hello@srs.io',
  phone: '+1 (415) 555-0192',
  address: '340 Pine Street, Suite 800, San Francisco, CA 94104',
  hours: 'Mon – Fri, 9 am – 6 pm PST',
};
