import { motion } from 'framer-motion';
import {
  Target,
  Compass,
  CheckCircle2,
  Shield,
  Zap,
  Eye,
  Crosshair,
  Layers,
  Scale,
} from 'lucide-react';

interface CoreValue {
  id: string;
  name: string;
  description: string;
  icon: typeof Target;
}

const coreValues: CoreValue[] = [
  {
    id: 'precision',
    name: 'Precision',
    description:
      'Rigorous typographic hierarchy, millimeter-exact grid alignments, and zero arbitrary pixels.',
    icon: Crosshair,
  },
  {
    id: 'substance',
    name: 'Substance',
    description:
      'Design that cuts past ephemeral trends; every aesthetic decision is backed by strategic commercial rationale.',
    icon: Layers,
  },
  {
    id: 'discipline',
    name: 'Discipline',
    description:
      'Uncompromising commitment to craftsmanship, milestone timelines, and production-grade delivery.',
    icon: Scale,
  },
  {
    id: 'integrity',
    name: 'Integrity',
    description:
      'Radical honesty in creative direction, sovereign client confidentiality, and transparent collaboration.',
    icon: Shield,
  },
  {
    id: 'boldness',
    name: 'Boldness',
    description:
      'Fearless visual presence engineered to shatter digital fatigue and command global attention.',
    icon: Zap,
  },
  {
    id: 'clarity',
    name: 'Clarity',
    description:
      'Eliminating visual clutter until only pure, unmistakable communicative impact remains.',
    icon: Eye,
  },
];

export default function AboutExperience() {
  return (
    <section
      id="about"
      className="py-28 px-6 max-w-7xl mx-auto border-t border-[#262626]"
    >
      <div className="space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-4 max-w-3xl"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white leading-[1.08]">
            Adeolu Olumide Oluwole{' '}
            <span className="text-[#22FF00] font-normal">(Saint)</span>
          </h2>
          <p className="text-base text-[#8E8E8E] leading-relaxed">
            Visual Designer and Creative Strategist architecting layout-driven visual systems, editorial monographs, and digital interfaces. Focused on crafting brand presences that cannot be ignored.
          </p>
        </motion.div>

        {/* Mission & Vision: 2 High-Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#161616] border border-[#262626] hover:border-[#22FF00]/50 transition-colors relative overflow-hidden group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#22FF00]/5 rounded-full blur-2xl group-hover:bg-[#22FF00]/10 transition-colors pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold tracking-wider text-[#A3A3A3] uppercase">
                  OUR MISSION
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#111111] border border-[#262626] flex items-center justify-center text-[#22FF00]">
                  <Target className="w-5 h-5" />
                </div>
              </div>

              <blockquote className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white leading-snug">
                &ldquo;To transform ambitious brands into unforgettable visual forces through bold, intentional design systems built to be seen, felt, and remembered.&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#262626] flex items-center gap-2 text-xs font-mono text-[#22FF00]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Purpose-built commercial impact</span>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#161616] border border-[#262626] hover:border-[#22FF00]/50 transition-colors relative overflow-hidden group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#22FF00]/5 rounded-full blur-2xl group-hover:bg-[#22FF00]/10 transition-colors pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold tracking-wider text-[#A3A3A3] uppercase">
                  OUR VISION
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#111111] border border-[#262626] flex items-center justify-center text-[#22FF00]">
                  <Compass className="w-5 h-5" />
                </div>
              </div>

              <blockquote className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white leading-snug">
                &ldquo;To be globally recognized as the go-to designer for layout-driven, strategic branding that feels elite, fearless, and unmistakable.&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#262626] flex items-center gap-2 text-xs font-mono text-[#22FF00]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Global benchmark standard</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values: 6 Sleek Dark Cards with Neon Green Accents */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-[-0.04em] text-white">
                Core Values
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#8E8E8E] max-w-md">
              Six immutable principles guiding every system, glyph, and layout produced in the studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl bg-[#161616] border border-[#262626] hover:border-[#22FF00]/50 transition-all duration-300 group space-y-4 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#111111] border border-[#262626] flex items-center justify-center text-[#22FF00] group-hover:scale-110 group-hover:bg-[#22FF00] group-hover:text-[#0B0B0B] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[#8E8E8E]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-lg font-bold tracking-tight text-white group-hover:text-[#22FF00] transition-colors">
                      {val.name}
                    </h4>
                    <p className="text-xs text-[#8E8E8E] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
