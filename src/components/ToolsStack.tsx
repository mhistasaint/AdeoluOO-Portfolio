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
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* CorelDRAW iconic vector pen-nib & balloon silhouette */}
        <path d="M12 2C7.03 2 3 6.03 3 11c0 3.73 2.29 6.93 5.56 8.28v1.89c0 .46.37.83.83.83h5.22c.46 0 .83-.37.83-.83v-1.89C18.71 17.93 21 14.73 21 11c0-4.97-4.03-9-9-9zm-1.11 18.5h2.22v-.89h-2.22v.89zm1.11-17C16.14 3.5 19.5 6.86 19.5 11c0 3.2-2.02 5.95-4.89 7.03l-.44.17v.8H9.83v-.8l-.44-.17C6.52 16.95 4.5 14.2 4.5 11c0-4.14 3.36-7.5 7.5-7.5zm0 1.5c-3.1 0-4.8 2.8-4.8 5.8 0 2.2 1.1 4.5 2.5 5.7.4-.7.9-1.6 1.4-2.8-.8-.6-1.4-1.6-1.4-2.7 0-1.8 1-3.2 2.3-3.2s2.3 1.4 2.3 3.2c0 1.1-.6 2.1-1.4 2.7.5 1.2 1 2.1 1.4 2.8 1.4-1.2 2.5-3.5 2.5-5.7 0-3-1.7-5.8-4.8-5.8z" />
      </svg>
    ),
  },
  {
    name: 'Photoshop',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Clean typographic Ps monogram inside rounded-corner stroke frame */}
        <path
          d="M4.5 3h15c.83 0 1.5.67 1.5 1.5v15c0 .83-.67 1.5-1.5 1.5h-15c-.83 0-1.5-.67-1.5-1.5v-15C3 3.67 3.67 3 4.5 3zm14.8 16.3V4.7H4.7v14.6h14.6z"
          fillRule="evenodd"
        />
        {/* P letter */}
        <path d="M7 7.5h3.6c1.6 0 2.7.9 2.7 2.3 0 1.5-1.1 2.3-2.7 2.3H8.7v4.4H7V7.5zm1.7 3.2h1.7c.6 0 1.1-.3 1.1-.9 0-.5-.5-.9-1.1-.9H8.7v1.8z" />
        {/* s letter */}
        <path d="M15.4 12.2c-.9 0-1.5.4-1.5 1.1 0 1.2 2.9.8 2.9 2.9 0 1.3-1 2-2.3 2-1.3 0-2.2-.7-2.3-1.8l1.3-.2c.1.6.5 1 1.1 1 .6 0 1-.3 1-.8 0-1.2-2.9-.8-2.9-2.9 0-1.3 1-2 2.3-2 1.1 0 1.9.5 2.1 1.5l-1.3.2c-.1-.5-.5-.7-.9-.7z" />
      </svg>
    ),
  },
  {
    name: 'Canva',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Authentic Canva calligraphic C loop glyph */}
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.8 13.8c-1.3 1.4-3.3 1.7-4.9.7-2.1-1.3-2.8-4-1.8-6.3.8-1.8 2.5-3 4.5-3 1.6 0 2.9.7 3.5 1.8l-1.5 1c-.4-.7-1.2-1.1-2-1.1-1.3 0-2.4.9-2.8 2.1-.6 1.7 0 3.7 1.5 4.5 1 .6 2.3.4 3.1-.4l.4 1.1v-.4z" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Authentic 5-element geometric Figma mark */}
        <path d="M8 2h4v4H8a2 2 0 1 1 0-4zm4 4h4a2 2 0 1 1 0 4h-4V6zm-4 4h4v4H8a2 2 0 1 1 0-4zm4 4h4a2 2 0 1 1 0 4h-4v-4zm-4 4h4v2a2 2 0 1 1-4 0v-2z" />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Authentic folded Visual Studio Code ribbon mark */}
        <path d="M17.5 2.5l-6.8 5.7L6.5 4.5 3 6.8v10.4l3.5 2.3 4.2-3.7 6.8 5.7 3-1.5V4l-3-1.5zm-.5 4.7v9.6l-5-4.8 5-4.8zM5 8.7l3 2.3-3 2.3V8.7z" />
      </svg>
    ),
  },
  {
    name: 'Google AI Studio',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Authentic four-point Gemini / AI Studio sparkle star with secondary small sparkle */}
        <path d="M11.5 1.5c.2 4.6 3.9 8.3 8.5 8.5-4.6.2-8.3 3.9-8.5 8.5-.2-4.6-3.9-8.3-8.5-8.5 4.6-.2 8.3-3.9 8.5-8.5z" />
        <path d="M19 15c.1 2.2 1.8 3.9 4 4-2.2.1-3.9 1.8-4 4-.1-2.2-1.8-3.9-4-4 2.2-.1 3.9-1.8 4-4z" />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Sleek geometric upward delta / A vector mark */}
        <path d="M12 2L21 19h-4.2l-4.8-9.6L7.2 19H3L12 2zm0 13.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6z" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    icon: () => (
      <svg className="w-full h-full fill-none stroke-current" viewBox="0 0 24 24">
        {/* Anthropic Claude radial starburst / asterisk */}
        <g strokeWidth="2.4" strokeLinecap="round">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="5.6" y1="18.4" x2="18.4" y2="5.6" />
        </g>
      </svg>
    ),
  },
];

export default function ToolsStack() {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]">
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

        {/* Clean, Bare Monochrome Icon Row (Single Horizontal Line on Desktop, Grid on Mobile) */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-7 sm:gap-10 lg:gap-12 mt-6 sm:mt-8 select-none">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                tabIndex={0}
                role="img"
                aria-label={tool.name}
                className="group relative flex items-center justify-center p-2 rounded-lg cursor-pointer focus:outline-none"
              >
                {/* Bare Monochrome Vector SVG Icon */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 text-white/55 dark:text-white/55 [html.light_&]:text-[#0B0B0B]/55 group-hover:text-[#22FF00] dark:group-hover:text-[#22FF00] [html.light_&]:group-hover:text-[#15803D] group-focus:text-[#22FF00] dark:group-focus:text-[#22FF00] [html.light_&]:group-focus:text-[#15803D] group-hover:scale-110 group-focus:scale-110 transition-all duration-300 flex items-center justify-center">
                  <Icon />
                </div>

                {/* Sleek Floating Micro-Tooltip on Hover / Focus / Tap */}
                <div
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#161616] dark:bg-[#161616] [html.light_&]:bg-white border border-[#2E2E2E] dark:border-[#2E2E2E] [html.light_&]:border-[#CBD5E1] shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-200 z-30 whitespace-nowrap"
                >
                  <span className="text-[11px] font-medium tracking-tight text-white dark:text-white [html.light_&]:text-[#0B0B0B]">
                    {tool.name}
                  </span>
                  {/* Subtle Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-[#2E2E2E] dark:border-t-[#2E2E2E] [html.light_&]:border-t-[#CBD5E1]" />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
