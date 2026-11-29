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
      className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      <div className="space-y-12 sm:space-y-16 md:space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-6 sm:space-y-8 w-full"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.08]">
            About Adeolu<span className="text-[var(--accent-text)]">OO</span>
          </h2>

          {/* Full 5-Paragraph Biography */}
          <div className="w-full space-y-4 sm:space-y-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#374151] mb-10 sm:mb-12">
            <p>
              Adeolu Olumide Oluwole is a graphic designer, brand strategist, and creative entrepreneur with a passion for turning ideas into meaningful visual and digital experiences.
            </p>
            <p>
              His work spans graphic design, brand identity, visual communication, creative direction, and website design and development. He enjoys translating ideas into compelling visuals, building distinctive brand identities, and creating designs that communicate effectively. Beyond aesthetics, he approaches design with an understanding of purpose, audience, positioning, and the objectives a creative solution is meant to achieve. He is equally interested in the technical side of bringing ideas to life, combining design thinking with web technologies to create functional, engaging and responsive digital experiences.
            </p>
            <p>
              He is also the founder of Chazon Creative Agency, a creative venture focused on helping ambitious businesses build purposeful, distinctive and enduring brands. Through Chazon, he explores the intersection of creativity, strategy, business and technology, with a vision to build solutions that create lasting value.
            </p>
            <p>
              Beyond his professional pursuits, Adeolu is a believer, writer, music enthusiast, singer and songwriter. He is curious about ideas and enjoys reading, learning, and exploring subjects such as leadership, business, history, culture, technology, and personal development. He has a growing interest in human development and nation-building, particularly in contributing to a better society and creating opportunities for others. Above all, his faith in God shapes his values, perspective, and understanding of purpose.
            </p>
            <p>
              He is a continuous learner, constantly developing his abilities, expanding his perspective, and exploring new possibilities. He believes in growth, purposeful work, and using whatever gifts and opportunities he has to make a meaningful contribution.
            </p>
          </div>
        </motion.div>

        {/* Mission & Vision: 2 High-Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-4 sm:p-7 md:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/50 transition-colors relative overflow-hidden group shadow-sm hover:shadow-md"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[var(--accent-fill)]/5 rounded-full blur-2xl group-hover:bg-[var(--accent-fill)]/10 transition-colors pointer-events-none" />

            <div className="space-y-3.5 sm:space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  OUR MISSION
                </span>
                <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)]">
                  <Target className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
              </div>

              <blockquote className="text-base sm:text-xl md:text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-snug">
                &ldquo;To transform ambitious brands into unforgettable visual forces through bold, intentional design systems built to be seen, felt, and remembered.&rdquo;
              </blockquote>

              <div className="pt-2.5 sm:pt-4 border-t border-[var(--border-subtle)] flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[var(--accent-text)]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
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
            className="p-4 sm:p-7 md:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/50 transition-colors relative overflow-hidden group shadow-sm hover:shadow-md"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-[var(--accent-fill)]/5 rounded-full blur-2xl group-hover:bg-[var(--accent-fill)]/10 transition-colors pointer-events-none" />

            <div className="space-y-3.5 sm:space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  OUR VISION
                </span>
                <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)]">
                  <Compass className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
              </div>

              <blockquote className="text-base sm:text-xl md:text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-snug">
                &ldquo;To be globally recognized as the go-to designer for layout-driven, strategic branding that feels elite, fearless, and unmistakable.&rdquo;
              </blockquote>

              <div className="pt-2.5 sm:pt-4 border-t border-[var(--border-subtle)] flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[var(--accent-text)]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Global benchmark standard</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values: 6 Sleek Cards with Accents */}
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
                Core Values
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
              Six immutable principles guiding every system, glyph, and layout produced in the studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6">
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
                  className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/50 transition-all duration-300 group space-y-2.5 sm:space-y-4 shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)] group-hover:scale-110 group-hover:bg-[var(--accent-fill)] group-hover:text-[var(--bg-primary)] transition-all">
                      <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1 sm:space-y-1.5">
                    <h4 className="text-sm sm:text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                      {val.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed">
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
