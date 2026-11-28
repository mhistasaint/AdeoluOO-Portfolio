export interface Project {
  id: string;
  title: string;
  category: 'Brand Identity' | 'Print & Layout' | 'Digital';
  year: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  coverImage: string;
  galleryImages: string[];
  tagline?: string;
  metrics?: string;
  accentColor?: string;
}

export type ProjectCategory = 'All' | 'Brand Identity' | 'Print & Layout' | 'Digital';

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'Brand Identity',
  'Print & Layout',
  'Digital',
];

export const projectsData: Project[] = [
  {
    id: 'krypton-identity',
    title: 'Krypton Protocol',
    category: 'Brand Identity',
    year: '2025',
    client: 'Krypton Labs GmbH',
    tagline: 'Cryptographic security meets architectural minimalism.',
    summary:
      'A complete visual identity system and bespoke design language for an institutional-grade liquidity network.',
    challenge:
      'The client operated in a crowded DeFi and web3 market plagued by neon cliches and uninspired gradients. They needed an austere, institutional aesthetic that communicated sovereign-grade reliability, regulatory confidence, and mathematical precision.',
    solution:
      'Engineered an architectural brand identity rooted in monolithic geometry, deep obsidian surfaces, and high-visibility kinetic highlights. Developed custom typography rules, grid matrices, and physical collateral specifications.',
    deliverables: [
      'Brand Architecture & Guidelines',
      'Custom Geometric Logomark & Monogram',
      'Interactive Design System & Tokens',
      'Physical Stationery & Metallic Print Specs',
      'Spatial Event Graphics & Exhibition Stage',
    ],
    coverImage: '/images/project-1-cover.svg',
    galleryImages: [
      '/images/project-1-1.svg',
      '/images/project-1-2.svg',
      '/images/project-1-3.svg',
      '/images/project-1-4.svg',
      '/images/project-1-5.svg',
    ],
    metrics: '$240M+ TVL secured post-rebrand',
    accentColor: '#22FF00',
  },
  {
    id: 'monolith-monograph',
    title: 'Monolith Architectural Annual',
    category: 'Print & Layout',
    year: '2024',
    client: 'Atelier Brutaliste & Co',
    tagline: 'Tactile editorial design celebrating heavyweight brutalist concrete.',
    summary:
      'A 320-page hardcover monograph exploring contemporary exposed-concrete architecture across Europe and West Africa.',
    challenge:
      'Showcasing nuanced tactile textures of rough-cast concrete, dramatic lighting, and rigorous structural drawings without sacrificing typography legibility or photographic tonal depth.',
    solution:
      'Crafted a bespoke 12-column editorial grid with asymmetric margins, blind-embossed black linen cover, Swiss-inspired typography hierarchy, and duotone offset lithography on 170gsm uncoated cotton paper.',
    deliverables: [
      'Editorial Direction & Layout System',
      'Hardcover Binding & Blind Deboss Die Specs',
      'Bespoke Typographic Scale & Grid Hierarchy',
      'Duotone Photo Color Correction Matrix',
      'Exhibition Companion Booklet & Poster Print',
    ],
    coverImage: '/images/project-2-cover.svg',
    galleryImages: [
      '/images/project-2-1.svg',
      '/images/project-2-2.svg',
      '/images/project-2-3.svg',
      '/images/project-2-4.svg',
      '/images/project-2-5.svg',
    ],
    metrics: 'Sold out 2,500 copies within 72 hours',
    accentColor: '#00FF2A',
  },
  {
    id: 'synthetix-platform',
    title: 'Synthetix AI Engine',
    category: 'Digital',
    year: '2025',
    client: 'Synthetix Systems Inc',
    tagline: 'Real-time neural telemetry and autonomous model orchestration.',
    summary:
      'A hyper-responsive web platform and command-line visual interface engineered for developers training autonomous models.',
    challenge:
      'Data-dense neural training pipelines required instant readability under high cognitive load. Existing dashboards felt sluggish, cluttered, and disconnected from high-performance terminal workflows.',
    solution:
      'Designed a dark obsidian interface featuring hardware-accelerated canvas streams, keyboard-first navigation shortcuts, custom monospaced telemetry gauges, and micro-interactions with zero latency.',
    deliverables: [
      'End-to-End Product Design (Figma & Tokens)',
      'Design System Primitives (Tailwind & Radix)',
      'Data Visualization & Real-time Canvas Shaders',
      'Interactive Micro-Animations & Sound FX Spec',
      'Design Engineering Prototype (React + TS)',
    ],
    coverImage: '/images/project-3-cover.svg',
    galleryImages: [
      '/images/project-3-1.svg',
      '/images/project-3-2.svg',
      '/images/project-3-3.svg',
      '/images/project-3-4.svg',
      '/images/project-3-5.svg',
    ],
    metrics: '4.8x faster user task execution',
    accentColor: '#22FF00',
  },
  {
    id: 'aether-editorial',
    title: 'Aether Quarterly: Issue 04',
    category: 'Print & Layout',
    year: '2024',
    client: 'Aether Cultural Foundation',
    tagline: 'Avant-garde typographic layout for modern philosophical discourse.',
    summary:
      'Curated quarterly magazine challenging conventional reading patterns through radical spatial typesetting and tactile spot-varnish finishes.',
    challenge:
      'Bridging classical literary essays with modern speculative technology discussions, requiring a visual rhythm that feels simultaneously timeless and daringly provocative.',
    solution:
      'Formulated an expressive kinetic typographic cadence utilizing high-contrast serif headlines against tight geometric sans metadata, printed using silver metallic ink on tinted Japanese paper.',
    deliverables: [
      'Publication Creative Direction',
      'Grid & Spatial Typographic System',
      'Spot UV & Silver Foil Print Production Files',
      'Limited Edition Slipcase & Packaging Box',
      'Digital Reader Experience & Micro-site',
    ],
    coverImage: '/images/project-4-cover.svg',
    galleryImages: [
      '/images/project-4-1.svg',
      '/images/project-4-2.svg',
      '/images/project-4-3.svg',
      '/images/project-4-4.svg',
      '/images/project-4-5.svg',
    ],
    metrics: 'Featured in European Design Awards 2024',
    accentColor: '#22FF00',
  },
  {
    id: 'vortex-spatial',
    title: 'Vortex Spatial Studio',
    category: 'Digital',
    year: '2025',
    client: 'Vortex Interactive AB',
    tagline: 'Cinematic 3D WebGL configurator and spatial audio engine.',
    summary:
      'An interactive hardware showroom engineered with real-time PBR shaders, procedural lighting, and zero-latency physics.',
    challenge:
      'Showcasing intricate mechanical hardware in real-time 3D on consumer mobile devices without thermal throttling or frame rate degradation.',
    solution:
      'Architected an ultra-lightweight WebGL pipeline featuring custom GLSL raymarching shaders, compressed glTF Draco meshes, dynamic level-of-detail (LOD), and spatial HRTF audio feedback.',
    deliverables: [
      'Interactive 3D Product Configurator',
      'Custom GLSL PBR Shaders & Lighting Engine',
      'WebAudio Spatial HRTF Acoustic Engine',
      'Performance Optimization & LOD System',
      'Headless E-Commerce Integration Pipeline',
    ],
    coverImage: '/images/project-5-cover.svg',
    galleryImages: [
      '/images/project-5-1.svg',
      '/images/project-5-2.svg',
      '/images/project-5-3.svg',
      '/images/project-5-4.svg',
      '/images/project-5-5.svg',
    ],
    metrics: '60 FPS sustained on mobile devices',
    accentColor: '#22FF00',
  },
  {
    id: 'nexus-cloud',
    title: 'Nexus Cloud Control',
    category: 'Brand Identity',
    year: '2024',
    client: 'Nexus Edge Systems',
    tagline: 'Sovereign global edge infrastructure and canary deployment mesh.',
    summary:
      'A comprehensive brand architecture and mission-critical developer console design for globally distributed edge compute networks.',
    challenge:
      'Enterprise DevOps infrastructure products often look intimidating and generic. Nexus needed an uncompromising, precision-engineered brand presence that commands trust from Fortune 500 SREs.',
    solution:
      'Devised a monolithic brand identity system inspired by telecommunication conduits and optical laser matrices, complete with strict technical documentation templates, physical datacenter signage, and CLI aesthetics.',
    deliverables: [
      'Global Brand Identity & Design Tokens',
      'Technical Documentation & SRE Guide System',
      'Datacenter Environmental Wayfinding & Signage',
      'Developer Console Interface & Terminal Theme',
      'Branded Enterprise Merchandise & Hardware Tags',
    ],
    coverImage: '/images/project-6-cover.svg',
    galleryImages: [
      '/images/project-6-1.svg',
      '/images/project-6-2.svg',
      '/images/project-6-3.svg',
      '/images/project-6-4.svg',
      '/images/project-6-5.svg',
    ],
    metrics: '150ms global atomic rollbacks',
    accentColor: '#22FF00',
  },
];
