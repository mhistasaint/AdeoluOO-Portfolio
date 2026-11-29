import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { brandData } from '../data/brandData';
import MagneticButton from './MagneticButton';
import { useTheme } from '../context/ThemeContext';

const EASE_ENTRANCE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const svgTextRef = useRef<SVGTextElement>(null);
  const [svgViewBox, setSvgViewBox] = useState('0 16 850 95');
  const [portraitMissing, setPortraitMissing] = useState(false);

  useEffect(() => {
    const updateBBox = () => {
      if (svgTextRef.current) {
        const bbox = svgTextRef.current.getBBox();
        if (bbox.width > 0 && bbox.height > 0) {
          // "AdeoluOO" has no descenders; baseline is at y=110.
          // Trim empty descender depth below y=111 so the SVG snugly bounds the glyphs:
          const visualBaseline = 111;
          const visualBottom = Math.min(bbox.y + bbox.height, visualBaseline);
          const trimmedHeight = Math.max(visualBottom - bbox.y, bbox.height * 0.7);
          setSvgViewBox(`${bbox.x} ${bbox.y} ${bbox.width} ${trimmedHeight}`);
        }
      }
    };

    updateBBox();
    if (document.fonts) {
      document.fonts.ready.then(updateBBox);
    }
    window.addEventListener('resize', updateBBox);
    return () => window.removeEventListener('resize', updateBBox);
  }, []);

  // Parallax: layers drift at different rates as you scroll out of the hero.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300 md:min-h-[700px]"
    >
      {/* ── Centerpiece portrait ─────────────────────────────── */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[80px] z-10 flex items-end justify-center md:top-[96px]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_ENTRANCE }}
          className="relative h-full origin-bottom flex items-end justify-center"
        >
          <img
            src={brandData.brand.heroPortrait}
            alt="Black-and-white side profile portrait of Adeolu"
            fetchPriority="high"
            decoding="async"
            onLoad={(e) => setPortraitMissing(e.currentTarget.naturalWidth < 16)}
            onError={() => setPortraitMissing(true)}
            className={`relative h-full w-auto max-w-none object-contain object-bottom grayscale contrast-125 opacity-100 ${
              theme === 'light' ? 'mix-blend-multiply opacity-85' : 'mix-blend-lighten'
            } ${portraitMissing ? 'invisible aspect-[4/5]' : ''}`}
          />

          {portraitMissing && (
            <div className="absolute inset-x-0 top-1/3 flex justify-center">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                Drop your cut-out at /public/images/hero-portrait.png
              </span>
            </div>
          )}

          {/* Light Mode Soft Bottom-to-Top Portrait Fade (All Screen Sizes) */}
          {theme === 'light' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#F8F9FA_0%,#F8F9FA_22%,rgba(248,249,250,0.84)_42%,rgba(248,249,250,0.2)_65%,transparent_85%)]"
            />
          )}

          {/* Dark Mode Mobile & Tablet bottom-up fade overlay (lg:hidden) */}
          {theme === 'dark' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 lg:hidden bg-[linear-gradient(to_top,#0B0B0B_0%,#0B0B0B_38%,rgba(11,11,11,0.75)_58%,transparent_80%)]"
            />
          )}

          {/* Dark Mode subtle bottom-only gradient fade at the very bottom hem */}
          {theme === 'dark' && (
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent"
            />
          )}
        </motion.div>
      </motion.div>

      {/* ── Main Hero Content Layout (Headline, Bio, AdeoluOO, Tagline) ── */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 sm:px-6 md:px-12 pt-[76px] sm:pt-[96px] pb-4 sm:pb-5 md:pb-7 w-full">
        {/* Mid-screen copy: Headline (left) & Bio + CTA (right) */}
        <div className={`mt-auto mb-4 sm:mb-6 md:mb-8 pt-10 sm:pt-16 md:pt-[18vh] grid grid-cols-1 md:grid-cols-12 items-start md:items-start gap-4 sm:gap-6 md:gap-8 ${
          theme === 'light'
            ? '[text-shadow:0_1px_16px_rgba(255,255,255,0.8)]'
            : '[text-shadow:0_2px_24px_rgba(0,0,0,0.65)]'
        }`}>
          {/* Left — strictly two-line headline top-aligned with right bio */}
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_ENTRANCE }}
            className="md:col-span-6 lg:col-span-5"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] sm:leading-[1.1] tracking-[-0.04em] text-[var(--text-primary)]">
              <span className="block md:whitespace-nowrap">Visual Designer &</span>
              <span className="block md:whitespace-nowrap mt-0.5 sm:mt-1">Creative Strategist</span>
            </h1>
          </motion.div>

          {/* Right — subheadline top-aligned with left headline + magnetic CTA */}
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE_ENTRANCE }}
            className="max-w-[24rem] md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 md:max-w-[26rem] md:justify-self-end flex flex-col items-start text-left"
          >
            <p className="text-xs sm:text-sm md:text-base font-medium leading-[1.5] text-[var(--text-secondary)]">
              {brandData.brand.description}
            </p>

            <div className="mt-4 sm:mt-6 md:mt-7">
              <MagneticButton
                href="#work"
                className={`group inline-flex items-center rounded-full py-2 px-4 sm:py-2.5 sm:pl-2.5 sm:pr-6 text-xs sm:text-sm md:text-[15px] font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] border ${
                  theme === 'light'
                    ? 'bg-[#15803D] hover:bg-[#166534] text-[#FFFFFF] shadow-[0_4px_18px_rgba(21,128,61,0.35)] border-[#15803D]'
                    : 'bg-[#22C55E] hover:bg-[#16A34A] text-[#0B0B0B] shadow-[0_0_25px_-6px_rgba(34,197,94,0.65)] hover:shadow-[0_0_35px_-6px_rgba(34,197,94,0.85)] border-[#16A34A]'
                }`}
              >
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-white text-[#0B0B0B] mr-2 sm:mr-3 shadow-sm">
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
                Explore my works
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Bottom foreground wordmark & tagline */}
        <div className="w-full pointer-events-none select-none">
          <motion.div
            style={{ y: wordmarkY }}
            className="w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38, ease: EASE_ENTRANCE }}
              className="w-full"
            >
              <svg
                viewBox={svgViewBox}
                className="w-full h-auto block overflow-visible select-none"
                aria-label="AdeoluOO"
                role="img"
              >
                <defs>
                  {theme === 'light' ? (
                    <linearGradient id="adeoluGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0B0B0B" />
                      <stop offset="68%" stopColor="#0B0B0B" />
                      <stop offset="72%" stopColor="#15803D" />
                      <stop offset="100%" stopColor="#15803D" />
                    </linearGradient>
                  ) : (
                    <linearGradient id="adeoluGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="68%" stopColor="#FFFFFF" />
                      <stop offset="72%" stopColor="#4ADE80" />
                      <stop offset="100%" stopColor="#4ADE80" />
                    </linearGradient>
                  )}
                </defs>
                <text
                  ref={svgTextRef}
                  x="0"
                  y="110"
                  fontSize="130"
                  fill="url(#adeoluGrad)"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                  }}
                >
                  AdeoluOO
                </text>
              </svg>

              <p className="mt-1 sm:mt-1.5 w-full flex justify-end gap-[0.45em] text-[11px] sm:text-sm md:text-[clamp(1rem,2.1vw,2.1rem)] font-semibold tracking-[-0.03em] text-right">
                <span className={theme === 'light' ? 'text-[#0B0B0B]' : 'text-[#FFFFFF]'}>
                  God.
                </span>
                <span className={theme === 'light' ? 'text-[#15803D]' : 'text-[#4ADE80] drop-shadow-[0_0_12px_rgba(74,222,128,0.35)]'}>
                  Graphics.
                </span>
                <span className={theme === 'light' ? 'text-[#0B0B0B]' : 'text-[#FFFFFF]'}>
                  Growth.
                </span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
