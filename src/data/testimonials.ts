export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    name: 'Marcus Vance',
    role: 'Founder & CEO',
    company: 'Nexus Labs',
    quote:
      'Adeolu delivered a visual identity that immediately positioned our platform alongside top-tier global technology leaders. The mathematical layout, typographic hierarchy, and vector precision were flawless from conception to launch.',
    avatarUrl: '/images/hero-portrait.webp',
  },
  {
    id: 'testimonial-2',
    name: 'Elena Rostova',
    role: 'Creative Director',
    company: 'Atelier Brutaliste',
    quote:
      'Working with Adeolu is an exercise in absolute clarity. His deep understanding of editorial grids and brutalist materiality brought our brand monograph to life. An unmatched eye for tactile digital layout and composition.',
    avatarUrl: '/images/hero-portrait.webp',
  },
  {
    id: 'testimonial-3',
    name: 'Viktor Lindqvist',
    role: 'Head of Brand',
    company: 'Krypton Labs GmbH',
    quote:
      'Adeolu transformed our fragmented product identity into an institutional powerhouse. The typography and layout precision gave our ecosystem an immediate aura of trust that directly accelerated our market expansion.',
    avatarUrl: '/images/hero-portrait.webp',
  },
  {
    id: 'testimonial-4',
    name: 'Sophia Mercer',
    role: 'Design Lead',
    company: 'Vanguard Horizon',
    quote:
      'From initial strategic sprint to complete visual architecture, Adeolu brought an extraordinary level of discipline and creative vision. He is a truly world-class creative partner for high-growth ventures.',
    avatarUrl: '/images/hero-portrait.webp',
  },
  {
    id: 'testimonial-5',
    name: 'Marcus Chen',
    role: 'Co-Founder & VP Product',
    company: 'Synthetix AI Systems',
    quote:
      'No generic templates, zero fluff. Adeolu distilled our complex autonomous workflows into a razor-sharp, zero-latency visual design system. The execution was on time, fearless, and globally premium.',
    avatarUrl: '/images/hero-portrait.webp',
  },
  {
    id: 'testimonial-6',
    name: 'Amara Okafor',
    role: 'Brand Strategy Director',
    company: 'Lumina Global',
    quote:
      'Adeolu has that rare blend of raw aesthetic intuition and meticulous technical execution. Our refreshed digital identity captured our mission flawlessly and resonated instantly across all international touchpoints.',
    avatarUrl: '/images/hero-portrait.webp',
  },
];
