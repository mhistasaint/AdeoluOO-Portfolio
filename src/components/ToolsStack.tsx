import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ToolItem {
  name: string;
  level: 'Expert' | 'Professional' | 'Intermediate';
  highlightLevel?: boolean;
  icon: () => ReactNode;
}

const graphicTools: ToolItem[] = [
  {
    name: 'Coreldraw',
    level: 'Expert',
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="#0B0B0B" stroke="#22FF00" strokeWidth="2.5" />
        <path
          d="M26 14C23.5 11.5 17 11.5 14.5 15.5C12 19.5 13 25 17 28C21 31 25.5 28 26.5 26"
          stroke="#22FF00"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="4.5" fill="#22FF00" />
      </svg>
    ),
  },
  {
    name: 'Canva',
    level: 'Professional',
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="canva-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill="url(#canva-grad)" />
        <path
          d="M25 15C23.5 13.5 20.5 13 18.5 14.5C15.5 16.5 15 21.5 17.5 24.5C19.5 27 23 27 25 25"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Photoshop',
    level: 'Intermediate',
    icon: () => (
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#001E36] border border-[#00A4E4]/40 flex items-center justify-center font-bold text-xs sm:text-base text-[#31A8FF] font-sans tracking-tight shrink-0 shadow-inner">
        Ps
      </div>
    ),
  },
  {
    name: 'Illustrator',
    level: 'Intermediate',
    icon: () => (
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#330000] border border-[#FF9A00]/40 flex items-center justify-center font-bold text-xs sm:text-base text-[#FF9A00] font-sans tracking-tight shrink-0 shadow-inner">
        Ai
      </div>
    ),
  },
  {
    name: 'Figma',
    level: 'Intermediate',
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 38 38" fill="none">
        <path d="M19 19C19 16.2386 16.7614 14 14 14H9V19H14C16.7614 19 19 16.2386 19 19Z" fill="#F24E1E" />
        <path d="M19 19C19 21.7614 16.7614 24 14 24H9V19H14C16.7614 19 19 21.7614 19 19Z" fill="#0ACF83" />
        <path d="M19 14C19 11.2386 21.2386 9 24 9H29V14H24C21.2386 14 19 11.2386 19 14Z" fill="#FF7262" />
        <path d="M19 9C19 11.7614 16.7614 14 14 14H9V9H14C16.7614 9 19 11.7614 19 9Z" fill="#F24E1E" />
        <path d="M19 19C19 21.7614 21.2386 24 24 24C26.7614 24 29 21.7614 29 19C29 16.2386 26.7614 14 24 14C21.2386 14 19 16.2386 19 19Z" fill="#1ABCFE" />
        <path d="M9 24C9 26.7614 11.2386 29 14 29C16.7614 29 19 26.7614 19 24V19H14C11.2386 19 9 21.2386 9 24Z" fill="#A259FF" />
      </svg>
    ),
  },
];

const webTools: ToolItem[] = [
  {
    name: 'Visual Studio Code',
    level: 'Expert',
    highlightLevel: true,
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 40 40" fill="none">
        <path
          d="M29.5 8.5L22 14.5L14.5 9L9.5 12.5V27.5L14.5 31L22 25.5L29.5 31.5L33 29.5V10.5L29.5 8.5Z"
          fill="#007ACC"
        />
        <path d="M22 14.5L14.5 20L22 25.5V14.5Z" fill="#1F9CF0" />
        <path d="M29.5 8.5L22 14.5V25.5L29.5 31.5L33 29.5V10.5L29.5 8.5Z" fill="#0065A9" />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    level: 'Expert',
    highlightLevel: true,
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="#0B0B0B" stroke="#22FF00" strokeWidth="2.5" />
        <polygon points="20,10 29,28 11,28" stroke="#22FF00" strokeWidth="2.5" fill="none" />
        <circle cx="20" cy="22" r="2.5" fill="#22FF00" />
      </svg>
    ),
  },
  {
    name: 'Codex',
    level: 'Expert',
    highlightLevel: true,
    icon: () => (
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0E2A38] border border-[#00D4FF]/40 flex items-center justify-center text-[#00D4FF] font-mono text-xs sm:text-sm font-bold shrink-0 shadow-inner">
        &lt;/&gt;
      </div>
    ),
  },
  {
    name: 'Claude Code',
    level: 'Expert',
    highlightLevel: true,
    icon: () => (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" fill="#1F1508" stroke="#D97706" strokeWidth="2" />
        <path
          d="M20 10V30M10 20H30M13 13L27 27M13 27L27 13"
          stroke="#F59E0B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function ToolsStack() {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="space-y-10 sm:space-y-16"
      >
        {/* Section Header */}
        <div className="space-y-3 sm:space-y-4 text-center flex flex-col items-center mx-auto max-w-5xl w-full">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)] lg:whitespace-nowrap">
            Tools &amp; Stack
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed lg:whitespace-nowrap">
            Proficiency across creative production tools and modern engineering environments, ensuring zero friction between creative conception and production-grade delivery.
          </p>
        </div>

        {/* Row 1: Graphic and Visual Designs */}
        <div className="space-y-4 sm:space-y-6 text-center">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-center">
            Graphic and Visual Designs
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-10 lg:gap-14 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            {graphicTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div key={tool.name} className="flex items-center gap-2.5 sm:gap-3.5 group min-w-[130px] sm:min-w-[150px] justify-start sm:justify-center">
                  <Icon />
                  <div className="space-y-0.5 text-left">
                    <span className="block text-xs sm:text-sm font-bold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors truncate">
                      {tool.name}
                    </span>
                    <span className="block text-[10px] sm:text-xs font-medium text-[var(--text-secondary)]">
                      {tool.level}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2: Web Design and Development */}
        <div className="space-y-4 sm:space-y-6 text-center">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] text-center">
            Web Design and Development
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-10 lg:gap-14 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
            {webTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div key={tool.name} className="flex items-center gap-2.5 sm:gap-3.5 group min-w-[140px] sm:min-w-[170px] justify-start sm:justify-center">
                  <Icon />
                  <div className="space-y-0.5 text-left">
                    <span className="block text-xs sm:text-sm font-bold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors truncate">
                      {tool.name}
                    </span>
                    <span className="block text-[10px] sm:text-xs font-semibold text-[var(--accent-text)]">
                      {tool.level}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
