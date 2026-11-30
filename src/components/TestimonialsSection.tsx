import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  brand: string;
  initials: string;
  avatarImage?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    author: 'Marcus Vance',
    brand: 'Nexus Labs',
    initials: 'MV',
    quote:
      'Adeolu delivered a visual identity that immediately positioned our platform alongside top-tier global technology leaders. The mathematical layout and vector precision were flawless.',
  },
  {
    id: 'testimonial-2',
    author: 'Viktor Lindqvist',
    brand: 'Krypton Labs GmbH',
    initials: 'VL',
    quote:
      'Adeolu transformed our fragmented product identity into an institutional powerhouse. The typography and layout precision gave our platform an immediate aura of trust that directly accelerated our $240M TVL milestone.',
  },
  {
    id: 'testimonial-3',
    author: 'Elena Rostova',
    brand: 'Atelier Brutaliste',
    initials: 'ER',
    quote:
      'Working with Adeolu is an exercise in absolute clarity. His understanding of editorial grids and brutalist materiality created a monograph that sold out within days. An unmatched eye for tactile layout design.',
  },
  {
    id: 'testimonial-4',
    author: 'Marcus Chen',
    brand: 'Synthetix AI Systems',
    initials: 'MC',
    quote:
      'No fluff, zero generic templates. Adeolu distilled our complex autonomous AI workflows into a razor-sharp, zero-latency visual design system. The execution was on time, fearless, and globally premium.',
  },
  {
    id: 'testimonial-5',
    author: 'Sophia Mercer',
    brand: 'Vanguard Horizon',
    initials: 'SM',
    quote:
      'From initial concept to complete visual architecture, Adeolu brought an extraordinary level of discipline and creative strategy to our brand. A world-class partner for high-growth visionaries.',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 32 : -32,
    opacity: 0,
  }),
};

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Gentle auto-advance timer (pausing on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6500);

    return () => clearInterval(timer);
  }, [handleNext, isPaused]);

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-12 sm:py-16 md:py-24 border-t border-[var(--border-subtle)] relative overflow-hidden bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="space-y-2 sm:space-y-3 mb-10 sm:mb-16 md:mb-20 text-center flex flex-col items-center mx-auto max-w-5xl w-full">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)] lg:whitespace-nowrap">
            Client Testimonials
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed lg:whitespace-nowrap">
            Direct feedback from founders, creative directors, and brands that built their visual presence with Adeolu.
          </p>
        </div>

        {/* Centered Single-Slide Carousel Layout */}
        <div
          className="relative max-w-4xl mx-auto flex flex-col items-center select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col items-center"
            >
              {/* Top Avatar Badge */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center shadow-sm">
                {current.avatarImage ? (
                  <img
                    src={current.avatarImage}
                    alt={current.author}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <span className="font-bold text-sm sm:text-lg text-[var(--accent-text)] tracking-tight">
                    {current.initials}
                  </span>
                )}
              </div>

              {/* Client Info */}
              <div className="mt-2.5 sm:mt-4 text-center">
                <div className="text-sm sm:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                  {current.author}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[var(--accent-text)] mt-0.5 sm:mt-1 tracking-normal">
                  {current.brand}
                </div>
              </div>

              {/* Flanked Quote Row with Low-Profile Chevron Arrows */}
              <div className="mt-4 sm:mt-8 md:mt-12 w-full flex items-center justify-between gap-1 sm:gap-4 md:gap-8">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="p-1 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] rounded-full shrink-0"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
                </button>

                <div className="flex-1 max-w-2xl px-1 sm:px-6">
                  <p className="text-sm sm:text-xl md:text-2xl lg:text-[1.6rem] italic font-normal leading-relaxed text-[var(--text-primary)] text-center">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="p-1 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] rounded-full shrink-0"
                >
                  <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Indicators (Active Elongated Pill, Inactive Dots) */}
          <div
            className="mt-8 sm:mt-12 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Testimonial pagination"
          >
            {testimonials.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] ${
                    isActive
                      ? 'w-6 h-1.5 bg-[var(--accent-fill)] shadow-sm'
                      : 'w-1.5 h-1.5 bg-[var(--border-subtle)] hover:bg-[var(--text-secondary)]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
