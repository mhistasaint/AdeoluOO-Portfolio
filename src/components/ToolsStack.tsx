import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ToolItem {
  name: string;
  icon: () => ReactNode;
}

const tools: ToolItem[] = [
  {
    name: 'CorelDraw',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <defs>
          <radialGradient id="corel-glow" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#38EF7D" />
            <stop offset="60%" stopColor="#11998E" />
            <stop offset="100%" stopColor="#0B5345" />
          </radialGradient>
          <linearGradient id="corel-rib" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A8FF78" />
            <stop offset="100%" stopColor="#78E08F" />
          </linearGradient>
        </defs>
        {/* Hot-air balloon / vector pen silhouette */}
        <path
          d="M18 3C10.82 3 5 8.82 5 16C5 21.6 8.5 26.3 13.5 28.1V31C13.5 31.8 14.2 32.5 15 32.5H21C21.8 32.5 22.5 31.8 22.5 31V28.1C27.5 26.3 31 21.6 31 16C31 8.82 25.18 3 18 3Z"
          fill="url(#corel-glow)"
        />
        {/* CorelDRAW balloon contour ribbons */}
        <path
          d="M18 3C14 7 12 12 12 18C12 23 13.5 26.5 15 28.5"
          stroke="url(#corel-rib)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M18 3C22 7 24 12 24 18C24 23 22.5 26.5 21 28.5"
          stroke="url(#corel-rib)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M18 3V28.5"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Basket base */}
        <path
          d="M15 30H21"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Photoshop',
    icon: () => (
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#001E36] border border-[#31A8FF]/40 flex items-center justify-center font-bold text-xs sm:text-sm text-[#31A8FF] font-sans tracking-tight shrink-0 shadow-sm">
        Ps
      </div>
    ),
  },
  {
    name: 'Canva',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="canva-grad-unified" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="16.5" fill="url(#canva-grad-unified)" />
        <path
          d="M23 13C21.6 11.5 18.5 11 16.2 12.8C13.2 15.1 13 20.2 15.5 23.2C17.5 25.5 21 25.4 22.8 23.4"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 38 38" fill="none">
        <path d="M19 19C19 16.2386 16.7614 14 14 14H9V19H14C16.7614 19 19 16.2386 19 19Z" fill="#F24E1E" />
        <path d="M19 19C19 21.7614 16.7614 24 14 24H9V19H14C16.7614 19 19 21.7614 19 19Z" fill="#0ACF83" />
        <path d="M19 14C19 11.2386 21.2386 9 24 9H29V14H24C21.2386 14 19 11.2386 19 14Z" fill="#FF7262" />
        <path d="M19 9C19 11.7614 16.7614 14 14 14H9V9H14C16.7614 9 19 11.7614 19 9Z" fill="#F24E1E" />
        <path d="M19 19C19 21.7614 21.2386 24 24 24C26.7614 24 29 21.7614 29 19C29 16.2386 26.7614 14 24 14C21.2386 14 19 16.2386 19 19Z" fill="#1ABCFE" />
        <path d="M9 24C9 26.7614 11.2386 29 14 29C16.7614 29 19 26.7614 19 24V19H14C11.2386 19 9 21.2386 9 24Z" fill="#A259FF" />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <path
          d="M26.5 7.5L19.8 13L13 8L8.5 11.2V24.8L13 28L19.8 23L26.5 28.5L29.5 26.8V9.2L26.5 7.5Z"
          fill="#007ACC"
        />
        <path d="M19.8 13L13 18L19.8 23V13Z" fill="#24A0ED" />
        <path d="M26.5 7.5L19.8 13V23L26.5 28.5L29.5 26.8V9.2L26.5 7.5Z" fill="#0065A9" />
      </svg>
    ),
  },
  {
    name: 'Google AI Studio',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="gemini-sparkle" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1A73E8" />
            <stop offset="50%" stopColor="#4285F4" />
            <stop offset="100%" stopColor="#8AB4F8" />
          </linearGradient>
        </defs>
        {/* Subtle rounded container */}
        <rect x="2" y="2" width="32" height="32" rx="8" fill="#1A1F2C" stroke="#4285F4" strokeOpacity="0.4" strokeWidth="1" />
        {/* Gemini 4-point sparkle mark */}
        <path
          d="M18 6C18 12.6274 12.6274 18 6 18C12.6274 18 18 23.3726 18 30C18 23.3726 23.3726 18 30 18C23.3726 18 18 12.6274 18 6Z"
          fill="url(#gemini-sparkle)"
        />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          className="fill-[#101912] [html.light_&]:fill-[#E8F5E9] stroke-[#22FF00]/40 [html.light_&]:stroke-[#15803D]/40"
          strokeWidth="1"
        />
        {/* Upward Delta / A Vector Mark */}
        <path
          d="M18 9L27 26H22.5L18 17L13.5 26H9L18 9Z"
          className="fill-[#22FF00] [html.light_&]:fill-[#15803D]"
        />
        <circle
          cx="18"
          cy="22.5"
          r="1.8"
          className="fill-white [html.light_&]:fill-white"
        />
      </svg>
    ),
  },
  {
    name: 'Claude',
    icon: () => (
      <svg className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <rect x="2" y="2" width="32" height="32" rx="8" fill="#251A17" stroke="#D97757" strokeOpacity="0.35" strokeWidth="1" />
        {/* Anthropic Claude radial starburst / asterisk */}
        <g stroke="#D97757" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="9" x2="18" y2="27" />
          <line x1="9" y1="18" x2="27" y2="18" />
          <line x1="11.5" y1="11.5" x2="24.5" y2="24.5" />
          <line x1="11.5" y1="24.5" x2="24.5" y2="11.5" />
        </g>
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
        className="space-y-8 sm:space-y-12"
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

        {/* Unified Tools Container: 2x4 on mobile, balanced center wrap on desktop */}
        <div className="p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-center gap-4 sm:gap-6 lg:gap-8">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="flex items-center gap-3 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#141414] dark:bg-[#141414] [html.light_&]:bg-white border border-[#262626] dark:border-[#262626] [html.light_&]:border-[#E2E8F0] shadow-sm hover:border-[var(--accent-text)] transition-colors group justify-start sm:justify-center"
                >
                  <Icon />
                  <span className="text-xs sm:text-sm font-semibold text-white dark:text-white [html.light_&]:text-[#0B0B0B] tracking-tight group-hover:text-[var(--accent-text)] transition-colors whitespace-nowrap">
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
