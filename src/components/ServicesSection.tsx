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
      <div className="lg:hidden text-center flex flex-col items-center mx-auto mb-6 sm:mb-8 space-y-2 max-w-xl">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white dark:text-white [html.light_&]:text-[#0B0B0B] text-center">
          Services
        </h2>
        <p className="text-xs sm:text-sm text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#4B5563] leading-relaxed text-center">
          Strategic visual design, brand systems, and web experiences crafted for ambitious brands.
        </p>
      </div>

      {/* Main Container: 90°-Rotated Left Label + Cards */}
      <div className="flex flex-col lg:flex-row items-stretch gap-3 sm:gap-5 lg:gap-6 xl:gap-8">
        {/* Desktop 90° Rotated SERVICES Display Heading (Exact 460px flush SVG) */}
        <div className="hidden lg:flex h-[460px] w-[76px] shrink-0 items-center justify-center select-none" aria-hidden="true">
          <svg
            viewBox="0 0 80 460"
            className="h-full w-full overflow-visible text-[#22FF00]/25 [html.light_&]:text-[#15803D]/30"
          >
            <text
              x="40"
              y="230"
              textAnchor="middle"
              dominantBaseline="central"
              transform="rotate(-90 40 230)"
              textLength="452"
              lengthAdjust="spacingAndGlyphs"
              style={{
                fontFamily: "'Anton', 'Bebas Neue', sans-serif",
                fontSize: "78px",
                fontWeight: 900,
                fill: "currentColor",
              }}
            >
              SERVICES
            </text>
          </svg>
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
                    ? 'border-[#22FF00] dark:border-[#22FF00] [html.light_&]:border-[#15803D] shadow-[0_0_30px_rgba(34,255,0,0.18)] dark:shadow-[0_0_30px_rgba(34,255,0,0.18)] [html.light_&]:shadow-[0_10px_25px_-5px_rgba(21,128,61,0.2)] bg-[#0C1F11] dark:bg-[#0C1F11] [html.light_&]:bg-[#DCFCE7]'
                    : 'border-[#22FF00]/45 dark:border-[#22FF00]/45 [html.light_&]:border-[#15803D] hover:border-[#22FF00] dark:hover:border-[#22FF00] bg-gradient-to-b from-[#1A6B27] via-[#124D1C] to-[#0B3312] dark:from-[#1A6B27] dark:via-[#124D1C] dark:to-[#0B3312] [html.light_&]:from-[#16A34A] [html.light_&]:via-[#15803D] [html.light_&]:to-[#116631]'
                }`}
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
                      className="relative z-10 w-full h-full select-none"
                    >
                      {/* Top-Left Pinned Status Dot */}
                      <div className="absolute top-5 left-5 pointer-events-none">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#22FF00] shadow-[0_0_10px_rgba(34,255,0,0.8)]" />
                      </div>

                      {/* Decoupled Fixed Top Position: Circular Double-Ring Badge sitting at the exact same Y coordinate */}
                      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-20 h-20 flex items-center justify-center">
                        {/* Outer Circular Ring */}
                        <div className="absolute inset-0 rounded-full border border-[#22FF00]/50 dark:border-[#22FF00]/50 [html.light_&]:border-white/50" />
                        {/* Inner Circular Glow Ring */}
                        <div className="absolute inset-1.5 rounded-full border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-white/30 bg-[#22FF00]/5 dark:bg-[#22FF00]/5 [html.light_&]:bg-white/10" />

                        {/* Graphic Design Icon */}
                        {service.id === 'graphic-design' && (
                          <svg viewBox="0 0 40 40" className="relative z-10 w-8 h-8 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                            <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                            <path d="M20 9 L27 18 L22 27 L18 27 L13 18 Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                            <line x1="20" y1="9" x2="20" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            <circle cx="20" cy="21" r="1.5" fill="currentColor" />
                          </svg>
                        )}

                        {/* Logo Design: Hexagon/Polygon + Geometric Monogram A */}
                        {service.id === 'logo-design' && (
                          <svg viewBox="0 0 40 40" className="relative z-10 w-9 h-9 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                            <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="none" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M13 26 L20 11 L27 26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            <line x1="16" y1="21" x2="24" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            <circle cx="20" cy="17" r="1.5" fill="currentColor" />
                          </svg>
                        )}

                        {/* Website Design: Browser wireframe with </> code */}
                        {service.id === 'website-design' && (
                          <svg viewBox="0 0 40 40" className="relative z-10 w-8 h-8 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                            <rect x="8" y="10" width="24" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                            <line x1="8" y1="16" x2="32" y2="16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                            <path d="M15 21 L12 23.5 L15 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M25 21 L28 23.5 L25 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <line x1="21.5" y1="19.5" x2="18.5" y2="27.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                        )}

                        {/* Branding: Compass / Star Identity Mark */}
                        {service.id === 'branding' && (
                          <svg viewBox="0 0 40 40" className="relative z-10 w-8 h-8 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                            <circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                            <polygon points="20,10 23,17 30,20 23,23 20,30 17,23 10,20 17,17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                            <circle cx="20" cy="20" r="2.5" fill="currentColor" />
                          </svg>
                        )}
                      </div>

                      {/* Rotated Vertical Service Title Cleanly Positioned Below in Lower Half */}
                      <div
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                        className="absolute bottom-14 left-1/2 -translate-x-1/2 text-lg xl:text-xl font-bold tracking-[-0.02em] text-white leading-none select-none"
                      >
                        {service.title}
                      </div>

                      {/* Bottom-Left Pinned Diagonal Arrow Badge */}
                      <div className="absolute bottom-5 left-5 pointer-events-none">
                        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-black/40 border border-[#22FF00]/40 text-[#22FF00] [html.light_&]:border-white/50 [html.light_&]:text-white group-hover:scale-110 transition-transform">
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
        <div className="lg:hidden flex flex-col gap-3 w-full">
          {services.map((service) => {
            const isExpanded = mobileExpandedId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => setMobileExpandedId(isExpanded ? '' : service.id)}
                className={`relative rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer select-none ${
                  isExpanded
                    ? 'border-[#22FF00] dark:border-[#22FF00] [html.light_&]:border-[#15803D] shadow-[0_0_24px_rgba(34,255,0,0.2)] dark:shadow-[0_0_24px_rgba(34,255,0,0.2)] [html.light_&]:shadow-[0_10px_25px_-5px_rgba(21,128,61,0.2)] bg-[#0C1F11] dark:bg-[#0C1F11] [html.light_&]:bg-[#DCFCE7]'
                    : 'border-[#22FF00]/45 dark:border-[#22FF00]/45 [html.light_&]:border-[#15803D] bg-gradient-to-r from-[#1A6B27] via-[#124D1C] to-[#0B3312] dark:from-[#1A6B27] dark:via-[#124D1C] dark:to-[#0B3312] [html.light_&]:from-[#16A34A] [html.light_&]:via-[#15803D] [html.light_&]:to-[#116631]'
                }`}
              >
                {/* Header Row (Always visible with circular double-ring emblem & title) */}
                <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Double-Ring Circular Emblem Badge */}
                    <div className="relative w-11 h-11 rounded-full flex items-center justify-center shrink-0">
                      <div className="absolute inset-0 rounded-full border border-[#22FF00]/50 dark:border-[#22FF00]/50 [html.light_&]:border-white/50" />
                      <div className="absolute inset-1 rounded-full border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-white/30 bg-[#22FF00]/10 dark:bg-[#22FF00]/10 [html.light_&]:bg-white/10" />

                      {service.id === 'graphic-design' && (
                        <svg viewBox="0 0 40 40" className="relative z-10 w-5 h-5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                          <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                          <path d="M20 9 L27 18 L22 27 L18 27 L13 18 Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                          <line x1="20" y1="9" x2="20" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      )}
                      {service.id === 'logo-design' && (
                        <svg viewBox="0 0 40 40" className="relative z-10 w-5 h-5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                          <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" fill="none" stroke="currentColor" strokeWidth="1.4" />
                          <path d="M13 26 L20 11 L27 26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {service.id === 'website-design' && (
                        <svg viewBox="0 0 40 40" className="relative z-10 w-5 h-5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                          <rect x="8" y="10" width="24" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M15 21 L12 23.5 L15 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          <path d="M25 21 L28 23.5 L25 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      )}
                      {service.id === 'branding' && (
                        <svg viewBox="0 0 40 40" className="relative z-10 w-5 h-5 text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-white">
                          <circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                          <polygon points="20,10 23,17 30,20 23,23 20,30 17,23 10,20 17,17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold tracking-tight text-white dark:text-white [html.light_&]:text-white truncate">
                      {service.title}
                    </h3>
                  </div>

                  {/* Right side: Arrow Badge */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-7 h-7 rounded-full bg-black/35 border border-[#22FF00]/40 text-[#22FF00] [html.light_&]:border-white/50 [html.light_&]:text-white shrink-0">
                      <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                    </div>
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
                      className="px-3.5 pb-4 sm:px-5 sm:pb-5 space-y-3 border-t border-[#22FF00]/25 dark:border-[#22FF00]/25 [html.light_&]:border-[#15803D]/25 pt-3"
                    >
                      {/* Visual Preview */}
                      <div className="w-full h-36 sm:h-48 rounded-xl overflow-hidden border border-[#22FF00]/30 dark:border-[#22FF00]/30 [html.light_&]:border-[#15803D]/35 bg-[var(--bg-primary)]">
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
