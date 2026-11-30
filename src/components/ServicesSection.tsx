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
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase bg-gradient-to-r from-[var(--accent-text)] via-[var(--accent-text)]/75 to-[var(--accent-text)]/40 bg-clip-text text-transparent">
          SERVICES
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Strategic visual design, brand systems, and web experiences crafted for ambitious brands.
        </p>
      </div>

      {/* Main Container: 90°-Rotated Left Label + Cards */}
      <div className="flex flex-col lg:flex-row items-stretch gap-3 sm:gap-5 lg:gap-6 xl:gap-8">
        {/* Desktop 90° Rotated SERVICES Display Heading (Exact 460px span from top edge to bottom edge, clean unwarped) */}
        <div className="hidden lg:flex items-center justify-center shrink-0 w-16 xl:w-20 h-[460px] select-none">
          <div
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
            className="font-['Bebas_Neue',sans-serif] uppercase tracking-[0.22em] text-[54px] xl:text-[60px] leading-none whitespace-nowrap text-[#22FF00]/[0.22] dark:text-[#22FF00]/[0.22] [html.light_&]:text-[#15803D]/25 select-none"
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
                className={`relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col group ${
                  isExpanded
                    ? 'border-[#22FF00] dark:border-[#22FF00] [html.light_&]:border-[#15803D] shadow-[0_0_30px_rgba(34,255,0,0.18)] dark:shadow-[0_0_30px_rgba(34,255,0,0.18)] [html.light_&]:shadow-[0_10px_25px_-5px_rgba(21,128,61,0.2)]'
                    : 'border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 hover:border-[#22FF00]/60 dark:hover:border-[#22FF00]/60 [html.light_&]:hover:border-[#15803D]/60'
                } bg-gradient-to-b from-[#112B18] via-[#0C1F11] to-[#0A140D] dark:from-[#112B18] dark:via-[#0C1F11] dark:to-[#0A140D] [html.light_&]:bg-[#E3F5E9]`}
              >
                {/* Collapsed Vertical State (Visible when not expanded) */}
                <AnimatePresence>
                  {!isExpanded && (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10 w-full h-full flex flex-col items-center justify-center select-none"
                    >
                      {/* Top-Left Pinned Status Dot */}
                      <div className="absolute top-5 left-5 pointer-events-none">
                        <div className="w-2 h-2 rounded-full bg-[#22FF00] dark:bg-[#22FF00] [html.light_&]:bg-[#15803D] opacity-80 shadow-[0_0_8px_rgba(34,255,0,0.6)] [html.light_&]:shadow-none" />
                      </div>

                      {/* Dead-Center Column: Centered Diamond Emblem + Centered Rotated Service Title */}
                      <div className="flex flex-col items-center justify-center gap-6">
                        {/* Centered Diamond Emblem with subtle accent backdrop */}
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          {/* Subtle glowing polygon/grid backdrop accent */}
                          <div className="absolute inset-0 rounded-xl bg-[#22FF00]/5 dark:bg-[#22FF00]/5 [html.light_&]:bg-[#15803D]/10 border border-[#22FF00]/20 dark:border-[#22FF00]/20 [html.light_&]:border-[#15803D]/25 rotate-45 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-105" />

                          {/* Graphic Design Emblem */}
                          {service.id === 'graphic-design' && (
                            <svg viewBox="0 0 80 80" className="relative z-10 w-16 h-16 drop-shadow-[0_0_8px_rgba(34,255,0,0.4)] [html.light_&]:drop-shadow-none">
                              {/* Golden ratio construction circles */}
                              <circle cx="40" cy="40" r="28" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="text-[#22FF00]/40 dark:text-[#22FF00]/40 [html.light_&]:text-[#15803D]/40" />
                              <circle cx="34" cy="36" r="16" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#22FF00]/50 dark:text-[#22FF00]/50 [html.light_&]:text-[#15803D]/50" />
                              {/* Editorial layout pen-nib */}
                              <path d="M40 18 L54 36 L44 54 L36 54 L26 36 Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <line x1="40" y1="18" x2="40" y2="40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <circle cx="40" cy="42" r="2.5" fill="currentColor" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <line x1="28" y1="62" x2="52" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                            </svg>
                          )}

                          {/* Logo Design Emblem: Polygon + Geometric Monogram (A) */}
                          {service.id === 'logo-design' && (
                            <svg viewBox="0 0 80 80" className="relative z-10 w-16 h-16 drop-shadow-[0_0_8px_rgba(34,255,0,0.4)] [html.light_&]:drop-shadow-none">
                              {/* Outer faceted polygon */}
                              <polygon points="40,12 64,26 64,54 40,68 16,54 16,26" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              {/* Intersecting Geometric Monogram A */}
                              <path d="M26 52 L40 22 L54 52" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                              <line x1="32" y1="41" x2="48" y2="41" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                              {/* Precision anchor node */}
                              <circle cx="40" cy="33" r="3" fill="currentColor" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                            </svg>
                          )}

                          {/* Website Design Emblem: Browser wireframe + code/cursor node */}
                          {service.id === 'website-design' && (
                            <svg viewBox="0 0 80 80" className="relative z-10 w-16 h-16 drop-shadow-[0_0_8px_rgba(34,255,0,0.4)] [html.light_&]:drop-shadow-none">
                              {/* Browser frame */}
                              <rect x="16" y="20" width="48" height="40" rx="6" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <line x1="16" y1="30" x2="64" y2="30" stroke="currentColor" strokeWidth="1.2" className="text-[#22FF00]/40 dark:text-[#22FF00]/40 [html.light_&]:text-[#15803D]/40" />
                              <circle cx="23" cy="25" r="1.5" fill="currentColor" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <circle cx="28" cy="25" r="1.5" fill="currentColor" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              {/* Code brackets / cursor node */}
                              <path d="M30 42 L25 47 L30 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                              <path d="M50 42 L55 47 L50 52" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                              <line x1="43" y1="39" x2="37" y2="55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                            </svg>
                          )}

                          {/* Branding Emblem: Compass & brand identity mark */}
                          {service.id === 'branding' && (
                            <svg viewBox="0 0 80 80" className="relative z-10 w-16 h-16 drop-shadow-[0_0_8px_rgba(34,255,0,0.4)] [html.light_&]:drop-shadow-none">
                              {/* Alignment axes */}
                              <circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" className="text-[#22FF00]/40 dark:text-[#22FF00]/40 [html.light_&]:text-[#15803D]/40" />
                              <line x1="40" y1="12" x2="40" y2="68" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="text-[#22FF00]/30 dark:text-[#22FF00]/30 [html.light_&]:text-[#15803D]/30" />
                              <line x1="12" y1="40" x2="68" y2="40" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="text-[#22FF00]/30 dark:text-[#22FF00]/30 [html.light_&]:text-[#15803D]/30" />
                              {/* Star diamond brand mark */}
                              <polygon points="40,20 46,34 60,40 46,46 40,60 34,46 20,40 34,34" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" className="text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D]" />
                              <circle cx="40" cy="40" r="4.5" fill="currentColor" className="text-[#FFFFFF] dark:text-[#FFFFFF] [html.light_&]:text-[#0B0B0B]" />
                            </svg>
                          )}
                        </div>

                        {/* Dead-Center Rotated Service Title */}
                        <div
                          style={{
                            writingMode: 'vertical-rl',
                            transform: 'rotate(180deg)',
                          }}
                          className="text-lg xl:text-xl font-bold tracking-[-0.02em] text-white dark:text-white [html.light_&]:text-[#0B0B0B] leading-none select-none"
                        >
                          {service.title}
                        </div>
                      </div>

                      {/* Bottom-Left Pinned Diagonal Arrow Badge */}
                      <div className="absolute bottom-5 left-5 pointer-events-none">
                        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-black/20 dark:bg-black/35 [html.light_&]:bg-[#15803D]/15 border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D] group-hover:scale-110 transition-transform">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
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
                      {/* Framed Visual Preview Window (flex-1 to fill space down to text) */}
                      <div className="relative flex-1 min-h-0 w-full mb-4 rounded-xl overflow-hidden border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 bg-[var(--bg-primary)] shadow-inner group">
                        <img
                          src={service.illustration}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-md bg-[var(--bg-primary)]/90 border border-[var(--border-subtle)] flex items-center gap-1 text-[10px] font-mono text-[var(--text-secondary)]">
                          <span>PREVIEW</span>
                          <ArrowUpRight className="w-3 h-3 text-[var(--accent-text)]" />
                        </div>
                      </div>

                      {/* Content Row: Title, Description & Tags */}
                      <div className="space-y-3 shrink-0">
                        <div>
                          <h3 className="text-xl xl:text-2xl font-bold tracking-[-0.03em] text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-xs xl:text-sm text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#374151] leading-relaxed line-clamp-2">
                            {service.description}
                          </p>
                        </div>

                        {/* Deliverable Tag Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.deliverables.map((pill) => (
                            <span
                              key={pill}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/20 dark:bg-black/35 [html.light_&]:bg-[#15803D]/10 border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 text-[#D4D4D4] dark:text-[#D4D4D4] [html.light_&]:text-[#15803D] hover:border-[#22FF00] dark:hover:border-[#22FF00] [html.light_&]:hover:border-[#15803D] transition-colors"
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
                className={`rounded-xl sm:rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                  isExpanded
                    ? 'border-[#22FF00] dark:border-[#22FF00] [html.light_&]:border-[#15803D] shadow-[0_0_20px_rgba(34,255,0,0.15)] dark:shadow-[0_0_20px_rgba(34,255,0,0.15)] [html.light_&]:shadow-[0_10px_25px_-5px_rgba(21,128,61,0.2)]'
                    : 'border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35'
                } bg-gradient-to-b from-[#112B18] via-[#0C1F11] to-[#0A140D] dark:from-[#112B18] dark:via-[#0C1F11] dark:to-[#0A140D] [html.light_&]:from-[#DCFCE7] [html.light_&]:via-[#E8F8EE] [html.light_&]:to-[#F2FBF5]`}
              >
                {/* Header Row (Always visible) */}
                <div className="p-3.5 sm:p-5 flex items-center justify-between">
                  <h3 className="text-base sm:text-xl font-bold tracking-[-0.02em] text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
                    {service.title}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-mono transition-transform duration-300 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D] ${
                        isExpanded ? 'rotate-90' : ''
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
                      className="px-3.5 pb-4 sm:px-5 sm:pb-5 space-y-2.5 sm:space-y-3.5 border-t border-[#22FF00]/25 dark:border-[#22FF00]/25 [html.light_&]:border-[#15803D]/25 pt-3"
                    >
                      {/* Visual Preview */}
                      <div className="w-full h-32 sm:h-44 rounded-lg sm:rounded-xl overflow-hidden border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 bg-[var(--bg-primary)]">
                        <img
                          src={service.illustration}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#374151] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {service.deliverables.map((pill) => (
                          <span
                            key={pill}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/20 dark:bg-black/35 [html.light_&]:bg-[#15803D]/10 border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 text-[#D4D4D4] dark:text-[#D4D4D4] [html.light_&]:text-[#15803D]"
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
