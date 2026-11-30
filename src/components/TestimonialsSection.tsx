import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData, type TestimonialItem } from '../data/testimonials';
import { useTheme } from '../context/ThemeContext';

export default function TestimonialsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeRevealedId, setActiveRevealedId] = useState<string | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const isResettingRef = useRef(false);

  // Triple set (18 cards) for infinite wrapping
  const tripleItems: (TestimonialItem & { cloneKey: string; originalIndex: number })[] = [
    ...testimonialsData.map((item, idx) => ({ ...item, cloneKey: `pre-${item.id}`, originalIndex: idx })),
    ...testimonialsData.map((item, idx) => ({ ...item, cloneKey: `mid-${item.id}`, originalIndex: idx })),
    ...testimonialsData.map((item, idx) => ({ ...item, cloneKey: `post-${item.id}`, originalIndex: idx })),
  ];

  const count = testimonialsData.length; // 6

  // Helper to get step size (card width + gap)
  const getStep = useCallback(() => {
    if (!scrollRef.current) return 300;
    const firstCard = scrollRef.current.firstElementChild as HTMLElement;
    if (!firstCard) return 300;
    const style = window.getComputedStyle(scrollRef.current);
    const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
    return firstCard.offsetWidth + gap;
  }, []);

  // Initialize scroll position to the start of the middle set (index 6)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const initPosition = () => {
      const step = getStep();
      const middleSetOffset = step * count;
      el.scrollLeft = middleSetOffset;
    };

    // Small delay to ensure flex layout measurement is ready
    const timer = setTimeout(initPosition, 100);
    window.addEventListener('resize', initPosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', initPosition);
    };
  }, [count, getStep]);

  // Infinite wrap listener on native scroll
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || isResettingRef.current) return;

    const step = getStep();
    if (step <= 0) return;

    const oneSetWidth = step * count;
    const currentScroll = el.scrollLeft;

    // Wrap backwards if user scrolled into the first set
    if (currentScroll < oneSetWidth * 0.5) {
      isResettingRef.current = true;
      el.scrollLeft = currentScroll + oneSetWidth;
      requestAnimationFrame(() => {
        isResettingRef.current = false;
      });
    }
    // Wrap forward if user scrolled into the third set
    else if (currentScroll >= oneSetWidth * 2) {
      isResettingRef.current = true;
      el.scrollLeft = currentScroll - oneSetWidth;
      requestAnimationFrame(() => {
        isResettingRef.current = false;
      });
    }

    // Calculate active index relative to 6 cards for progress indicator
    const rawIndex = Math.round(currentScroll / step);
    const normalizedIndex = ((rawIndex % count) + count) % count;
    setActiveIndex(normalizedIndex);
  }, [count, getStep]);

  // Arrow navigation
  const handlePrev = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getStep();
    el.scrollBy({ left: -step, behavior: 'smooth' });
  }, [getStep]);

  const handleNext = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getStep();
    el.scrollBy({ left: step, behavior: 'smooth' });
  }, [getStep]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Desktop Mouse Drag to Swipe
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollStartRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.2;
    scrollRef.current.scrollLeft = scrollStartRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // Card click / touch toggle
  const handleCardClick = (id: string) => {
    setActiveRevealedId((prev) => (prev === id ? null : id));
  };

  // Progress percentage (fraction of active card out of 6)
  const progressPercent = ((activeIndex + 1) / count) * 100;

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 md:py-24 border-t border-[var(--border-subtle)] relative overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Centered Section Header */}
        <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-14 md:mb-16 text-center flex flex-col items-center mx-auto max-w-5xl w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white dark:text-white [html.light_&]:text-[#0B0B0B] text-center">
            What people say
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3] dark:text-[#A3A3A3] [html.light_&]:text-[#4B5563] leading-relaxed text-center lg:whitespace-nowrap">
            Discover what satisfied clients have to say about their experiences working with Adeolu.
          </p>
        </div>

        {/* Carousel Native Scroll & Drag Viewport */}
        <div className="relative select-none">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className="flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-3 -my-3 px-1 -mx-1 touch-pan-x cursor-grab active:cursor-grabbing no-scrollbar"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {tripleItems.map((item) => {
              const isHovered = hoveredCardId === item.cloneKey;
              const isTapped = activeRevealedId === item.cloneKey;
              const isRevealed = isHovered || isTapped;

              return (
                <div
                  key={item.cloneKey}
                  className="shrink-0 w-[84%] sm:w-[calc(50%-10px)] lg:w-[calc(25%-18px)] snap-start"
                >
                  <div
                    onMouseEnter={() => setHoveredCardId(item.cloneKey)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => handleCardClick(item.cloneKey)}
                    className={`group relative aspect-[3/4] w-full rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 select-none shadow-md ${
                      isRevealed
                        ? isDark
                          ? 'border-[#22FF00] shadow-[0_0_28px_rgba(34,255,0,0.22)]'
                          : 'border-[#15803D] shadow-[0_12px_30px_-5px_rgba(21,128,61,0.3)]'
                        : isDark
                          ? 'border-[#22FF00]/20 hover:border-[#22FF00]/60 bg-[#0D140F]'
                          : 'border-[#15803D]/20 hover:border-[#15803D]/60 bg-[#DCE7E0]'
                    }`}
                  >
                    {/* Dark Mode Resting State: Seamless Full-Bleed Portrait + Deep Emerald Backlight + Dark Vignette */}
                    {isDark ? (
                      <div className="absolute inset-0 z-0 overflow-hidden bg-[#0D140F]">
                        {/* Deep emerald radial studio backlight behind portrait */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,255,0,0.16)_0%,rgba(11,11,11,0.95)_75%)]" />

                        {/* Client Portrait Photo (Full Bleed, 100% Height) */}
                        <img
                          src={item.avatarUrl}
                          alt={item.name}
                          className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-700 opacity-90 pointer-events-none"
                          loading="lazy"
                        />

                        {/* Smooth dark bottom vignette */}
                        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#090D0A] via-[#090D0A]/80 to-transparent pointer-events-none" />

                        {/* Dark Mode Resting Typography */}
                        <div className="absolute bottom-5 left-5 right-5 z-10 pointer-events-none space-y-0.5">
                          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight drop-shadow-sm">
                            {item.name}
                          </h3>
                          <p className="text-xs font-medium text-[#22FF00] tracking-tight drop-shadow-sm">
                            {item.role} &bull; {item.company}
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Light Mode Resting State: Seamless Full-Bleed Portrait + Studio-Sage Radial Backlight + Localized Fade */
                      <div className="absolute inset-0 z-0 overflow-hidden bg-[#DCE7E0]">
                        {/* Soft, subtle studio-sage radial backdrop behind portrait */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,128,61,0.10)_0%,rgba(220,231,224,0.95)_80%)]" />

                        {/* Client Portrait Photo (Full Bleed, 100% Height, Crisp & Un-washed) */}
                        <img
                          src={item.avatarUrl}
                          alt={item.name}
                          className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                          loading="lazy"
                        />

                        {/* Short, localized bottom-only fade that stays strictly below chin/shoulders */}
                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#DCE7E0] via-[#DCE7E0]/85 to-transparent pointer-events-none" />

                        {/* Light Mode Resting Typography */}
                        <div className="absolute bottom-5 left-5 right-5 z-10 pointer-events-none space-y-0.5">
                          <h3 className="text-base sm:text-lg font-bold text-[#0B0B0B] tracking-tight leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#15803D] tracking-tight truncate">
                            {item.role} &bull; {item.company}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Active / Revealed State: Rich Forest/Studio Emerald Gradient + Grid Surface (Dark Mode & Light Mode) */}
                    <motion.div
                      initial={false}
                      animate={{ opacity: isRevealed ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute inset-0 z-10 pointer-events-none bg-gradient-to-b ${
                        isDark
                          ? 'from-[#1A6B27] via-[#124D1C] to-[#0B3312]'
                          : 'from-[#16A34A] via-[#15803D] to-[#116631]'
                      }`}
                    >
                      {/* Architectural grid overlay */}
                      <div
                        className="absolute inset-0 opacity-15 pointer-events-none"
                        style={{
                          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px),
                                            linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                          backgroundSize: '24px 24px',
                        }}
                      />

                      {/* Radial green bloom */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,255,0,0.2),transparent_70%)] [html.light_&]:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15),transparent_70%)]" />
                    </motion.div>

                    {/* Revealed Card Content Layer (Always High-Contrast White Text on Rich Emerald) */}
                    <div
                      className={`absolute inset-0 z-20 p-5 sm:p-6 flex flex-col justify-between pointer-events-none transition-opacity duration-300 ${
                        isRevealed ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {/* Top Area: Status indicator & Name/Role when revealed */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-[11px] sm:text-xs font-medium text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#DCFCE7] tracking-tight">
                            {item.role} &bull; {item.company}
                          </p>
                        </div>

                        {/* Decorative Quote Icon in Revealed State */}
                        <div className="text-white/80 shrink-0">
                          <Quote className="w-5 h-5 sm:w-6 sm:h-6 rotate-180" />
                        </div>
                      </div>

                      {/* Bottom Area: Revealed Full Testimonial Quote (Zero Line-Clamp Truncation) */}
                      <div className="space-y-2">
                        <div className="w-7 h-0.5 bg-[#22FF00] dark:bg-[#22FF00] [html.light_&]:bg-white/80 rounded-full mb-1" />
                        <p className="text-[11px] sm:text-xs leading-relaxed text-white/95 font-normal tracking-normal">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls: Horizontal Progress Track (No 01/06 Numbers) + Circular Left/Right Arrows */}
        <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4 select-none">
          {/* Centered Horizontal Progress Bar Indicator (Without Numbering) */}
          <div className="w-32 sm:w-44 h-1.5 bg-[#262626] dark:bg-[#262626] [html.light_&]:bg-[#E2E8F0] rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-[#22FF00] dark:bg-[#22FF00] [html.light_&]:bg-[#15803D] rounded-full"
              animate={{
                width: `${progressPercent}%`,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Left & Right Circular Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#22FF00] dark:hover:border-[#22FF00] [html.light_&]:hover:border-[#15803D] hover:text-[var(--accent-text)] transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#22FF00] dark:hover:border-[#22FF00] [html.light_&]:hover:border-[#15803D] hover:text-[var(--accent-text)] transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
