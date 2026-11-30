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
        {/* Striped Hot-Air Balloon with curved vertical panel ribs + small separate trapezoidal basket underneath */}
        <path d="M12 2C7.3 2 3.8 5.7 3.8 10.3c0 3.2 1.6 5.8 4 7.6.7.5 1.4 1.1 1.7 1.9h5c.3-.8 1-1.4 1.7-1.9 2.4-1.8 4-4.4 4-7.6C20.2 5.7 16.7 2 12 2zm-1.1 16.4c-.6-.4-1.3-.9-1.9-1.5C7.2 15.3 6.3 13.2 6.3 10.3c0-3.3 2.1-5.8 4.6-6.4v14.5zm2.2 0V3.9c2.5.6 4.6 3.1 4.6 6.4 0 2.9-.9 5-2.7 6.6-.6.6-1.3 1.1-1.9 1.5z" />
        {/* Trapezoidal basket underneath */}
        <path d="M9.8 21h4.4l-.6 1.8H10.4l-.6-1.8z" />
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
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        {/* Clean geometric outline/stroke version of the Figma mark */}
        {/* Top left half-pill */}
        <path d="M12 2.5H8.5a3 3 0 0 0 0 6H12v-6z" />
        {/* Top right half-pill */}
        <path d="M12 2.5h3.5a3 3 0 0 1 0 6H12v-6z" />
        {/* Middle left half-pill */}
        <path d="M12 8.5H8.5a3 3 0 0 0 0 6H12v-6z" />
        {/* Middle right circle */}
        <circle cx="15.5" cy="11.5" r="3" />
        {/* Bottom teardrop loop */}
        <path d="M12 14.5H8.5a3 3 0 0 0 3 3v-3z" />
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
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none">
        {/* Rounded-corner square outline with open top-right corner */}
        <path
          d="M13.5 3H6.5A3.5 3.5 0 0 0 3 6.5v11A3.5 3.5 0 0 0 6.5 21h11a3.5 3.5 0 0 0 3.5-3.5v-7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Crisp four-point Gemini sparkle star positioned directly in the open top-right gap */}
        <path
          d="M18.5 2.5c.2 2.3 1.8 3.9 4.1 4.1-2.3.2-3.9 1.8-4.1 4.1-.2-2.3-1.8-3.9-4.1-4.1 2.3-.2 3.9-1.8 4.1-4.1z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Antigravity',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Smooth curved arch / organic A silhouette with rounded apex, gently flaring legs, and smooth concave arch underneath */}
        <path d="M12 2.2c-3.1 0-5.5 3.8-6.8 9.5-.9 4-1.6 7.6-2.2 9.5-.3.8.3 1.6 1.2 1.6h3.4c.7 0 1.3-.5 1.5-1.2.6-2.4 1.4-4.8 2.9-4.8s2.3 2.4 2.9 4.8c.2.7.8 1.2 1.5 1.2h3.4c.9 0 1.5-.8 1.2-1.6-.6-1.9-1.3-5.5-2.2-9.5-1.3-5.7-3.7-9.5-6.8-9.5z" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    icon: () => (
      <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
        {/* Anthropic Claude 12-ray radial starburst in flat monochrome currentColor */}
        <path d="M12 2.5a1.2 1.2 0 0 1 1.2 1.2v2.8a1.2 1.2 0 1 1-2.4 0V3.7A1.2 1.2 0 0 1 12 2.5zm0 13.8a1.2 1.2 0 0 1 1.2 1.2v2.8a1.2 1.2 0 1 1-2.4 0v-2.8a1.2 1.2 0 0 1 1.2-1.2zm9.5-4.3a1.2 1.2 0 0 1-1.2 1.2h-2.8a1.2 1.2 0 1 1 0-2.4h2.8a1.2 1.2 0 0 1 1.2 1.2zm-13.8 0a1.2 1.2 0 0 1-1.2 1.2H3.7a1.2 1.2 0 1 1 0-2.4h2.8a1.2 1.2 0 0 1 1.2 1.2zm11.4 6.7a1.2 1.2 0 0 1-1.7 0l-2-2a1.2 1.2 0 1 1 1.7-1.7l2 2a1.2 1.2 0 0 1 0 1.7zm-9.8-9.8a1.2 1.2 0 0 1-1.7 0l-2-2a1.2 1.2 0 0 1 1.7-1.7l2 2a1.2 1.2 0 0 1 0 1.7zm9.8-3.4a1.2 1.2 0 0 1 0 1.7l-2 2a1.2 1.2 0 1 1-1.7-1.7l2-2a1.2 1.2 0 0 1 1.7 0zm-9.8 9.8a1.2 1.2 0 0 1 0 1.7l-2 2a1.2 1.2 0 1 1-1.7-1.7l2-2a1.2 1.2 0 0 1 1.7 0z" />
        <circle cx="12" cy="12" r="2.2" />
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
