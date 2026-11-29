import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  illustration: string;
}

const services: ServiceItem[] = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Custom editorial layouts, campaign visuals, print collateral, and high-converting marketing assets crafted with mathematical precision.',
    deliverables: ['Print & Editorial', 'Campaign Visuals', 'Social Systems'],
    illustration: '/images/service-graphic.svg',
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    description:
      'Distinct, timeless brand marks, monograms, and geometric identity systems built for instant recognition across digital and physical mediums.',
    deliverables: ['Brand Marks', 'Monograms', 'Vector Grids'],
    illustration: '/images/service-logo.svg',
  },
  {
    id: 'website-design',
    title: 'Website Design',
    description:
      'Intentional, conversion-focused web interfaces and interactive digital experiences engineered to elevate brand authority.',
    deliverables: ['UI/UX Systems', 'Responsive Web', 'Interactive Prototypes'],
    illustration: '/images/service-web.svg',
  },
  {
    id: 'branding',
    title: 'Branding',
    description:
      'End-to-end visual identity architecture, typography systems, color strategy, and brand guidelines that position ambitious businesses globally.',
    deliverables: ['Visual Identity', 'Brand Strategy', 'Style Guidelines'],
    illustration: '/images/service-branding.svg',
  },
];

export default function ServicesSection() {
  // On desktop, hovering any card expands it. Defaults to first card expanded.
  const [activeHoverId, setActiveHoverId] = useState<string | null>('graphic-design');

  // Mobile / tablet tap-to-expand state (defaults to first card expanded)
  const [mobileExpandedId, setMobileExpandedId] = useState<string>('graphic-design');

  return (
    <section
      id="services"
      className="relative py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Mobile / Tablet Header (< 1024px) */}
      <div className="lg:hidden mb-6 sm:mb-8 space-y-1.5 sm:space-y-2">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.03em] uppercase text-[var(--accent-text)]">
          SERVICES
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Strategic visual design, brand systems, and web experiences crafted for ambitious brands.
        </p>
      </div>

      {/* Main Container: 90°-Rotated Left Label + Cards */}
      <div className="flex flex-col lg:flex-row items-stretch gap-3 sm:gap-5 lg:gap-4 xl:gap-5">
        {/* Desktop 90° Rotated SERVICES Title Bar (lg:flex) */}
        <div className="hidden lg:flex flex-col items-center justify-center py-8 px-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm shrink-0 w-14 xl:w-16 h-[460px] select-none">
          {/* 90°-Rotated Bold Green Uppercase Label */}
          <div
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
            className="flex items-center justify-center tracking-[0.28em] text-sm xl:text-base font-extrabold uppercase text-[var(--accent-text)]"
          >
            SERVICES
          </div>
        </div>

        {/* Desktop Accordion Row (lg:flex) */}
        <div
          onMouseLeave={() => setActiveHoverId('graphic-design')}
          className="hidden lg:flex flex-1 items-stretch gap-3.5 xl:gap-4 h-[460px]"
        >
          {services.map((service) => {
            const isExpanded = activeHoverId === service.id;

            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setActiveHoverId(service.id)}
                layout
                animate={{
                  flex: isExpanded ? 2.6 : 0.85,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  background: 'var(--card-service-bg)',
                  borderColor: isExpanded
                    ? 'var(--card-service-border-active)'
                    : 'var(--card-service-border)',
                  boxShadow: isExpanded ? 'var(--card-service-shadow-active)' : 'none',
                }}
                className="relative rounded-2xl overflow-hidden border transition-colors duration-300 cursor-pointer flex flex-col group"
              >
                {/* Background Artwork Layer for both states */}
                <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-25 overflow-hidden">
                  <img
                    src={service.illustration}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover filter blur-[2px] scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 dark:from-black/40 dark:to-transparent" />
                </div>

                {/* Collapsed Vertical State (Visible when not expanded) */}
                <AnimatePresence>
                  {!isExpanded && (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 w-full h-full flex flex-col justify-between p-5 select-none"
                    >
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-fill)]/70 opacity-60" />

                      {/* Rotated Service Title */}
                      <div
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                        className="text-lg xl:text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] my-auto self-start pl-1"
                      >
                        {service.title}
                      </div>

                      <div className="flex items-center justify-center w-7 h-7 rounded-full bg-black/10 dark:bg-black/30 border border-[var(--card-service-border)] text-[var(--text-secondary)]">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expanded Detailed Layout (Visible when expanded) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                      className="relative z-10 w-full h-full p-6 flex flex-col justify-between"
                    >
                      {/* Framed Visual Preview Window */}
                      <div className="relative mb-3 w-full h-44 rounded-xl overflow-hidden border border-[var(--card-service-border)] bg-[var(--bg-primary)] shadow-inner group">
                        <img
                          src={service.illustration}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-md bg-[var(--bg-primary)]/90 backdrop-blur-md border border-[var(--border-subtle)] flex items-center gap-1 text-[10px] font-mono text-[var(--text-secondary)]">
                          <span>PREVIEW</span>
                          <ArrowUpRight className="w-3 h-3 text-[var(--accent-text)]" />
                        </div>
                      </div>

                      {/* Content Row: Title, Description & Tags */}
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-xl xl:text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-xs xl:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                            {service.description}
                          </p>
                        </div>

                        {/* Deliverable Tag Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.deliverables.map((pill) => (
                            <span
                              key={pill}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/10 dark:bg-black/35 border border-[var(--card-service-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--card-service-border-active)] transition-colors"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile & Tablet Interactive Cards (< 1024px) */}
        <div className="lg:hidden flex flex-col gap-2.5 sm:gap-3.5 w-full">
          {services.map((service) => {
            const isExpanded = mobileExpandedId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => setMobileExpandedId(isExpanded ? '' : service.id)}
                style={{
                  background: 'var(--card-service-bg)',
                  borderColor: isExpanded
                    ? 'var(--card-service-border-active)'
                    : 'var(--card-service-border)',
                  boxShadow: isExpanded ? 'var(--card-service-shadow-active)' : 'none',
                }}
                className="rounded-xl sm:rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Header Row (Always visible) */}
                <div className="p-3.5 sm:p-5 flex items-center justify-between">
                  <h3 className="text-base sm:text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    {service.title}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono transition-transform duration-300 text-[var(--text-secondary)] ${
                        isExpanded ? 'rotate-90 text-[var(--accent-text)]' : ''
                      }`}
                    >
                      →
                    </span>
                  </div>
                </div>

                {/* Collapsible Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-3.5 pb-4 sm:px-5 sm:pb-5 space-y-2.5 sm:space-y-3.5 border-t border-[var(--card-service-border)] pt-3"
                    >
                      {/* Visual Preview */}
                      <div className="w-full h-32 sm:h-44 rounded-lg sm:rounded-xl overflow-hidden border border-[var(--card-service-border)] bg-[var(--bg-primary)]">
                        <img
                          src={service.illustration}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {service.deliverables.map((pill) => (
                          <span
                            key={pill}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/10 dark:bg-black/35 border border-[var(--card-service-border)] text-[var(--text-secondary)]"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
