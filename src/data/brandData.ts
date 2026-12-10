/**
 * Brand Identity Design Tokens & Portfolio Configuration
 *
 * Primary Abyss Black: #0B0B0B / #111111 (deep obsidian background)
 * Elevated Card Surface: #161616 with subtle 1px solid #262626 borders
 * Saint White: #FFFFFF / #F5F5F5
 * Accent Neon Green: #22FF00 / #00FF2A (high-visibility electric green)
 * Gray Smoke: #8E8E8E / #A3A3A3
 * Typography: Clean geometric sans-serif (Plus Jakarta Sans / Inter) with tight display tracking (-0.04em)
 */

export interface ColorToken {
  hex: string;
  name: string;
  variable: string;
  description: string;
}

export interface BrandTokens {
  colors: {
    abyss: {
      primary: ColorToken;
      secondary: ColorToken;
    };
    card: {
      surface: ColorToken;
      border: ColorToken;
    };
    saint: {
      primary: ColorToken;
      alt: ColorToken;
    };
    neon: {
      primary: ColorToken;
      glow: ColorToken;
    };
    smoke: {
      primary: ColorToken;
      muted: ColorToken;
    };
  };
  typography: {
    fontFamily: string;
    displayTracking: string;
    headlineContrast: string;
  };
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  metrics?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface BrandData {
  brand: {
    name: string;
    tagline: string;
    headline: string;
    description: string;
    logoMark: string;
    heroPortrait: string;
  };
  tokens: BrandTokens;
  socials: Array<{
    name: string;
    url: string;
    icon: string;
  }>;
  navigation: Array<{
    label: string;
    href: string;
  }>;
  projects: Project[];
}

export const brandTokens: BrandTokens = {
  colors: {
    abyss: {
      primary: {
        hex: '#0B0B0B',
        name: 'Abyss Obsidian Black',
        variable: '--color-abyss-primary',
        description: 'Deep obsidian backdrop base layer',
      },
      secondary: {
        hex: '#111111',
        name: 'Abyss Charcoal',
        variable: '--color-abyss-secondary',
        description: 'Secondary deep surface contrast',
      },
    },
    card: {
      surface: {
        hex: '#161616',
        name: 'Elevated Card Surface',
        variable: '--color-card-surface',
        description: 'Elevated container & card background',
      },
      border: {
        hex: '#262626',
        name: 'Subtle Card Border',
        variable: '--color-card-border',
        description: 'Crisp 1px boundary border',
      },
    },
    saint: {
      primary: {
        hex: '#FFFFFF',
        name: 'Saint White',
        variable: '--color-saint-white',
        description: 'Crisp pure white display contrast',
      },
      alt: {
        hex: '#F5F5F5',
        name: 'Saint Off-White',
        variable: '--color-saint-offwhite',
        description: 'Subtle high-contrast body text',
      },
    },
    neon: {
      primary: {
        hex: '#22C55E',
        name: 'Accent Emerald Green',
        variable: '--color-neon-primary',
        description: 'Refined modern emerald green accent',
      },
      glow: {
        hex: '#16A34A',
        name: 'Accent Emerald Glow',
        variable: '--color-neon-glow',
        description: 'Toned-down luminous highlight & glow',
      },
    },
    smoke: {
      primary: {
        hex: '#8E8E8E',
        name: 'Gray Smoke',
        variable: '--color-smoke-primary',
        description: 'Balanced neutral supporting copy',
      },
      muted: {
        hex: '#A3A3A3',
        name: 'Light Smoke',
        variable: '--color-smoke-muted',
        description: 'Secondary muted label metadata',
      },
    },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    displayTracking: '-0.04em',
    headlineContrast: 'font-semibold tracking-[-0.04em] text-white',
  },
};

export const brandData: BrandData = {
  brand: {
    name: 'Adeolu OO',
    tagline: 'God. Graphics. Growth.',
    headline: 'Visual Designer & Creative Strategist',
    description:
      "I help brands that want to be seen build a presence that's impossible to ignore: clean, intentional, and globally premium. No fluff. No noise. Just visuals that speak louder than words and also convert.",
    logoMark: '/images/logo-mark.svg',
    heroPortrait: '/images/hero-portrait.webp',
  },
  tokens: brandTokens,
  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com', icon: 'Github' },
    { name: 'Twitter / X', url: 'https://twitter.com', icon: 'Twitter' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  ],
  projects: [
    {
      id: 'project-1',
      title: 'Synthetix AI Engine',
      category: 'AI Platform & Interface',
      tagline: 'Autonomous AI orchestration engine with real-time streaming visuals.',
      description:
        'Next-generation intelligent agent runner featuring zero-latency reactive rendering and hardware-accelerated graphics.',
      image: '/images/project-3-cover.svg',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      metrics: '4.8x faster execution, 99.99% uptime',
      liveUrl: 'https://example.com/project-1',
      githubUrl: 'https://github.com/example/project-1',
      featured: true,
    },
    {
      id: 'project-2',
      title: 'Krypton Protocol',
      category: 'Fintech & Web3',
      tagline: 'Decentralized liquidity vault with cryptographic safety guarantees.',
      description:
        'A resilient institutional-grade liquidity engine operating with sub-second finality and biometric authorization.',
      image: '/images/project-1-cover.svg',
      tags: ['TypeScript', 'Tailwind CSS', 'Web3', 'Node.js'],
      metrics: '$240M+ TVL secured',
      liveUrl: 'https://example.com/project-2',
      githubUrl: 'https://github.com/example/project-2',
      featured: true,
    },
    {
      id: 'project-3',
      title: 'Chronos Real-Time Analytics',
      category: 'Data Infrastructure',
      tagline: 'Ultra-low latency telemetry ingest and streaming visualization matrix.',
      description:
        'Distributed monitoring system capable of ingesting billions of events daily with instant percentile queries.',
      image: '/images/project-2-cover.svg',
      tags: ['React', 'Lenis', 'Tailwind CSS', 'WebGL'],
      metrics: '<12ms query response at scale',
      liveUrl: 'https://example.com/project-3',
      githubUrl: 'https://github.com/example/project-3',
      featured: true,
    },
    {
      id: 'project-4',
      title: 'Aether Design System',
      category: 'UI/UX Ecosystem',
      tagline: 'Hyper-minimalist, tokenized component system for enterprise design teams.',
      description:
        'Strictly typed headless design primitives engineered for accessible micro-interactions and dark-mode elegance.',
      image: '/images/project-4-cover.svg',
      tags: ['Framer Motion', 'Tailwind CSS', 'Accessibility'],
      metrics: 'Over 50 accessible primitives',
      liveUrl: 'https://example.com/project-4',
      githubUrl: 'https://github.com/example/project-4',
      featured: false,
    },
    {
      id: 'project-5',
      title: 'Vortex Spatial Studio',
      category: 'Interactive Web',
      tagline: 'Interactive 3D product showcase powered by modern WebGL shaders.',
      description:
        'A fluid cinematic journey showcasing luxury hardware through smooth kinetic physics and interactive cameras.',
      image: '/images/project-5-cover.svg',
      tags: ['Three.js', 'Lenis', 'TypeScript', 'Tailwind'],
      metrics: '60 FPS silky smooth interactions',
      liveUrl: 'https://example.com/project-5',
      githubUrl: 'https://github.com/example/project-5',
      featured: false,
    },
    {
      id: 'project-6',
      title: 'Nexus Cloud Control',
      category: 'Developer Platform',
      tagline: 'Global edge deployments and configuration management with instant diffs.',
      description:
        'Unified edge orchestration CLI and dashboard enabling effortless multi-cloud canary rollouts.',
      image: '/images/project-6-cover.svg',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
      metrics: 'Instant atomic rollbacks in 150ms',
      liveUrl: 'https://example.com/project-6',
      githubUrl: 'https://github.com/example/project-6',
      featured: false,
    },
  ],
};

export default brandData;
