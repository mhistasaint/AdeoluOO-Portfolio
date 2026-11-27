import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: {
          DEFAULT: '#0B0B0B',
          primary: '#0B0B0B',
          secondary: '#111111',
          light: '#111111',
        },
        card: {
          surface: '#161616',
          border: '#262626',
        },
        saint: {
          DEFAULT: '#FFFFFF',
          white: '#FFFFFF',
          alt: '#F5F5F5',
          offwhite: '#F5F5F5',
        },
        neon: {
          DEFAULT: '#22FF00',
          green: '#22FF00',
          glow: '#00FF2A',
          accent: '#00FF2A',
        },
        smoke: {
          DEFAULT: '#8E8E8E',
          gray: '#8E8E8E',
          muted: '#A3A3A3',
          light: '#A3A3A3',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        'tight-display': '-0.04em',
      },
    },
  },
  plugins: [],
} satisfies Config
