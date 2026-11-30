import { motion } from 'framer-motion';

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
          className="space-y-6 sm:space-y-8 w-full flex flex-col items-center text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-[var(--text-primary)] leading-[1.08] text-center lg:whitespace-nowrap">
            About Adeolu<span className="text-[var(--accent-text)]">OO</span>
          </h2>

          {/* Full 5-Paragraph Biography (Comfortably readable max-w-5xl) */}
          <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#374151] mb-10 sm:mb-12 text-center">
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

        {/* Mission & Vision: 2 High-Impact Cards with Watermark Typography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative overflow-hidden rounded-2xl p-8 sm:p-10 bg-[#141414] dark:bg-[#141414] [html.light_&]:bg-white border border-[#262626] dark:border-[#262626] [html.light_&]:border-[#E2E8F0] shadow-sm transition-all duration-300 hover:border-[#22FF00] dark:hover:border-[#22FF00] [html.light_&]:hover:border-[#15803D] hover:shadow-[0_0_28px_rgba(34,255,0,0.14)] dark:hover:shadow-[0_0_28px_rgba(34,255,0,0.14)] [html.light_&]:hover:shadow-[0_10px_28px_rgba(21,128,61,0.12)] cursor-default"
          >
            {/* Hover-only ambient glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#22FF00]/15 dark:bg-[#22FF00]/15 [html.light_&]:bg-[#15803D]/15 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Giant Faded Background Watermark Word (0.16 opacity) */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-black uppercase tracking-tight text-[84px] sm:text-[104px] lg:text-[116px] leading-none text-[#22FF00]/[0.16] dark:text-[#22FF00]/[0.16] [html.light_&]:text-[#15803D]/[0.16]"
            >
              MISSION
            </div>

            {/* High-contrast foreground quote */}
            <blockquote className="relative z-10 text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
              &ldquo;To transform ambitious brands into unforgettable visual forces through bold, intentional design systems built to be seen, felt, and remembered.&rdquo;
            </blockquote>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl p-8 sm:p-10 bg-[#141414] dark:bg-[#141414] [html.light_&]:bg-white border border-[#262626] dark:border-[#262626] [html.light_&]:border-[#E2E8F0] shadow-sm transition-all duration-300 hover:border-[#22FF00] dark:hover:border-[#22FF00] [html.light_&]:hover:border-[#15803D] hover:shadow-[0_0_28px_rgba(34,255,0,0.14)] dark:hover:shadow-[0_0_28px_rgba(34,255,0,0.14)] [html.light_&]:hover:shadow-[0_10px_28px_rgba(21,128,61,0.12)] cursor-default"
          >
            {/* Hover-only ambient glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#22FF00]/15 dark:bg-[#22FF00]/15 [html.light_&]:bg-[#15803D]/15 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Giant Faded Background Watermark Word (0.16 opacity) */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-black uppercase tracking-tight text-[84px] sm:text-[104px] lg:text-[116px] leading-none text-[#22FF00]/[0.16] dark:text-[#22FF00]/[0.16] [html.light_&]:text-[#15803D]/[0.16]"
            >
              VISION
            </div>

            {/* High-contrast foreground quote */}
            <blockquote className="relative z-10 text-lg sm:text-xl lg:text-2xl font-semibold leading-snug text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
              &ldquo;To be globally recognized as the go-to designer for layout-driven, strategic branding that feels elite, fearless, and unmistakable.&rdquo;
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

