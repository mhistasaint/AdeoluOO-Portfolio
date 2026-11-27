import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { brandData } from '../data/brandData';
import MagneticButton from './MagneticButton';

const EASE_ENTRANCE = [0.22, 1, 0.36, 1] as const;

// Tagline: God (white), Graphics (neon green), Growth (white)
const TAGLINE = [
  { word: 'God.', className: 'text-[#FFFFFF]' },
  { word: 'Graphics.', className: 'text-[#22FF00] drop-shadow-[0_0_12px_rgba(34,255,0,0.45)]' },
  { word: 'Growth.', className: 'text-[#FFFFFF]' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgTextRef = useRef<SVGTextElement>(null);
  const [svgViewBox, setSvgViewBox] = useState('0 16 850 95');
  const reduceMotion = useReducedMotion();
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
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 180]);
  const taglineY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 60]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#0B0B0B] md:min-h-[700px]"
    >
      {/* ── Centerpiece portrait ─────────────────────────────── */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[80px] z-10 flex items-end justify-center md:top-[96px]"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_ENTRANCE }}
          className="relative h-full origin-bottom flex items-end justify-center"
        >
          <img
            src={brandData.brand.heroPortrait}
            alt="Black-and-white side profile portrait of Adeolu"
            fetchPriority="high"
            decoding="async"
            onLoad={(e) => setPortraitMissing(e.currentTarget.naturalWidth < 16)}
            onError={() => setPortraitMissing(true)}
            className={`relative h-full w-auto max-w-none object-contain object-bottom grayscale contrast-125 opacity-100 mix-blend-lighten ${
              portraitMissing ? 'invisible aspect-[4/5]' : ''
            }`}
          />

          {portraitMissing && (
            <div className="absolute inset-x-0 top-1/3 flex justify-center">
              <span className="rounded-full border border-[#262626] bg-[#161616]/80 px-3 py-1 font-mono text-[11px] text-[#8E8E8E]">
                Drop your cut-out at /public/images/hero-portrait.png
              </span>
            </div>
          )}

          {/* Subtle bottom-only black gradient fade at the very bottom hem */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent pointer-events-none"
          />
        </motion.div>
      </motion.div>

      {/* ── Main Hero Content Layout (Headline, Bio, AdeoluOO, Tagline) ── */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 sm:px-12 pt-[96px] pb-5 sm:pb-7 w-full">
        {/* Mid-screen copy: Headline (left) & Bio + CTA (right) */}
        <div className="mt-auto mb-6 sm:mb-8 pt-20 sm:pt-28 md:pt-[18vh] grid grid-cols-1 md:grid-cols-12 items-start md:items-start gap-8 [text-shadow:0_2px_24px_rgba(0,0,0,0.65)]">
          {/* Left — strictly two-line headline top-aligned with right bio */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_ENTRANCE }}
            className="md:col-span-6 lg:col-span-5"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.04em] text-white">
              <span className="block md:whitespace-nowrap">Visual Designer &</span>
              <span className="block md:whitespace-nowrap mt-1">Creative Strategist</span>
            </h1>
          </motion.div>

          {/* Right — subheadline top-aligned with left headline + magnetic CTA */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_ENTRANCE }}
            className="max-w-[24rem] md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 md:max-w-[26rem] md:justify-self-end flex flex-col md:items-end"
          >
            <p className="text-[clamp(0.9rem,1.05vw,1.05rem)] font-medium leading-[1.5] text-white">
              {brandData.brand.description}
            </p>

            <div className="mt-7">
              <MagneticButton
                href="#work"
                className="group inline-flex rounded-full bg-[#22FF00] py-2 pl-2 pr-6 text-[15px] font-semibold tracking-[-0.01em] text-[#0B0B0B] [text-shadow:none] shadow-[0_0_30px_-6px_rgba(34,255,0,0.75)] transition-[background-color,box-shadow] hover:bg-[#00FF2A] hover:shadow-[0_0_44px_-6px_rgba(34,255,0,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B0B0B]">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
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
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: EASE_ENTRANCE }}
              className="w-full"
            >
              <svg
                viewBox={svgViewBox}
                className="w-full h-auto block overflow-visible select-none"
                aria-label="AdeoluOO"
                role="img"
              >
                <defs>
                  <linearGradient id="adeoluGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="60%" stopColor="#B8FFB0" />
                    <stop offset="100%" stopColor="#22FF00" />
                  </linearGradient>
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
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: taglineY }}
            className="w-full"
          >
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE_ENTRANCE }}
              className="mt-1 sm:mt-1.5 w-full flex justify-end gap-[0.45em] text-xs sm:text-base md:text-[clamp(1rem,2.1vw,2.1rem)] font-semibold tracking-[-0.03em] text-right"
            >
              {TAGLINE.map(({ word, className }) => (
                <span key={word} className={className}>
                  {word}
                </span>
              ))}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
