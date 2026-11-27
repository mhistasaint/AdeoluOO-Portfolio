import { motion, type Variants } from 'framer-motion';
import {
  Compass,
  Palette,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Target,
} from 'lucide-react';

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Palette;
  features: string[];
  metrics: string;
  accent: string;
}

const services: Service[] = [
  {
    id: 'brand-identity',
    title: 'Brand Identity Systems',
    subtitle: 'Mathematical precision meets emotive soul.',
    description:
      'Complete end-to-end visual ecosystems designed for modern industry leaders. We architect memorable marks, comprehensive token systems, bespoke typography rules, and physical-to-digital design guidelines.',
    icon: Palette,
    features: [
      'Comprehensive Brand Guidelines & Manuals',
      'Custom Geometric Logomarks & Monograms',
      'Tokenized Design Systems & Color Matrices',
      'Physical Stationery & Foil Stamp Specifications',
      'Digital Collateral & Social Expression Systems',
    ],
    metrics: 'Engineered for sovereign brand equity',
    accent: '#22FF00',
  },
  {
    id: 'editorial-layout',
    title: 'Editorial & Print Layout',
    subtitle: 'Tactile materiality and rigorous typographic cadence.',
    description:
      'High-impact publication design, art monographs, editorial spreads, and spatial exhibition collateral. Built with bespoke multi-column grids, tactile stock selections, and meticulous offset print production standards.',
    icon: BookOpen,
    features: [
      'Architectural Monograph & Book Design',
      'Custom Swiss Grid Layout Architecture',
      'Pre-Press Production & Color Proofing',
      'Specialty Finishes (Spot UV, Emboss, Foil)',
      'Editorial Direction & Typography Curating',
    ],
    metrics: 'Museum & collector grade production',
    accent: '#00FF2A',
  },
  {
    id: 'visual-strategy',
    title: 'Visual Strategy & Art Direction',
    subtitle: 'Commercial positioning translated into unstoppable visual presence.',
    description:
      'Bridging high-level commercial objectives with razor-sharp aesthetic execution. We define conceptual frameworks, campaign art direction, digital product narratives, and launch experiences that command attention.',
    icon: Target,
    features: [
      'Market Positioning & Visual Audit Matrix',
      'Creative Direction for Launch Campaigns',
      'Digital Product Narrative & Spatial Storytelling',
      'Interactive Micro-Interaction Specifications',
      'Cross-Platform Visual Consistency Audits',
    ],
    metrics: 'Zero fluff. Pure visual authority.',
    accent: '#22FF00',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      damping: 24,
      stiffness: 120,
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-28 px-6 max-w-7xl mx-auto border-t border-[#262626]"
    >
      {/* Anchor helper for #process navigation */}
      <div id="process" className="absolute -top-28 left-0 pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="space-y-4 mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161616] border border-[#262626] text-xs font-medium text-[#22FF00]">
          <Compass className="w-3.5 h-3.5" />
          <span>Capabilities & Domain Expertise</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
          Services & Core Capabilities
        </h2>
        <p className="text-sm text-[#8E8E8E] max-w-2xl leading-relaxed">
          Targeted design disciplines focused on transforming ambitious brands into category-defining leaders. No generic templates—every solution is architected from first principles.
        </p>
      </motion.div>

      {/* 3-Column Bento Grid with Border-Glow Hover States */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-3xl bg-[#161616] border border-[#262626] p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-[#22FF00]/60 hover:shadow-[0_0_35px_rgba(34,255,0,0.18)]"
            >
              {/* Subtle ambient background glow on hover */}
              <div
                aria-hidden
                className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#22FF00]/5 blur-3xl group-hover:bg-[#22FF00]/15 transition-all duration-500 pointer-events-none"
              />

              <div className="space-y-6 relative z-10">
                {/* Header: Number & Icon */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#8E8E8E]">
                    0{index + 1} / DISCIPLINE
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#111111] border border-[#262626] flex items-center justify-center text-[#22FF00] group-hover:bg-[#22FF00] group-hover:text-[#0B0B0B] group-hover:border-[#22FF00] transition-all duration-300 shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-[-0.04em] text-white group-hover:text-[#22FF00] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#22FF00] tracking-tight">
                    {service.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-[#8E8E8E] leading-relaxed">
                  {service.description}
                </p>

                {/* Feature List */}
                <div className="pt-4 border-t border-[#262626] space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#A3A3A3]">
                    Key Deliverables:
                  </div>
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#F5F5F5]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22FF00] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Metric */}
              <div className="mt-8 pt-4 border-t border-[#262626] flex items-center justify-between text-xs font-mono text-[#8E8E8E] relative z-10">
                <span className="text-[#22FF00] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{service.metrics}</span>
                </span>
                <span className="text-[10px] text-[#A3A3A3]">Bespoke Scope</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
